/* server.js - Express tĩnh + Socket.IO phòng đấu authoritative */
'use strict';

const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const CONFIG = require('./public/js/config.js');
const U = require('./public/js/utils.js');
const Match = require('./public/js/systems/Match.js');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 3000;
const DT = CONFIG.match.fixedDt;
const STATE_EVERY = Math.max(1, Math.round(CONFIG.match.snapshotHz ? (1 / DT) / CONFIG.match.snapshotHz : 3));

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', function (_req, res) {
  res.json({ ok: true, playersOnline: io.engine.clientsCount, rooms: rooms.size });
});

const rooms = new Map();     // code -> room
let waitingSocket = null;    // hàng đợi quick match

const ACTION_KEYS = ['light', 'ki', 'rage', 'ult', 'combo', 'dash', 'up'];

// Giữ lại edge "vừa nhấn" nếu nhiều packet input tới giữa 2 tick server.
function mergeInput(previous, incoming) {
  const out = U.sanitizeInput(incoming);
  ACTION_KEYS.forEach(function (key) {
    out.pressed[key] = !!out.pressed[key] || !!(previous && previous.pressed && previous.pressed[key]);
  });
  return out;
}

function consumePressed(input) {
  ACTION_KEYS.forEach(function (key) { input.pressed[key] = false; });
}

function cleanName(value, fallback) {
  const name = String(value || '').replace(/[<>\r\n]/g, '').trim().slice(0, 16);
  return name || fallback;
}

function cleanCharacter(value) {
  return CONFIG.characters[value] ? value : 'tarin';
}

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return rooms.has(code) ? makeCode() : code;
}

function findRoomOf(socket) {
  for (const room of rooms.values()) {
    if (room.players.indexOf(socket) !== -1) return room;
  }
  return null;
}

function newRoom(socket, code) {
  const room = {
    code: code,
    players: [socket],
    match: null,
    inputs: [U.emptyInput(), U.emptyInput()],
    started: false,
    ended: false,
    interval: null,
    tick: 0,
    pendingEvents: [],
    rematchVotes: new Set()
  };
  rooms.set(code, room);
  socket.data.room = code;
  socket.data.seat = 0;
  socket.join(code);
  socket.emit('match:found', {
    room: code,
    seat: 0,
    name: socket.data.name,
    opponentName: '',
    waitingOpponent: true
  });
  return room;
}

function startRoom(room, socketB) {
  socketB.data.room = room.code;
  socketB.data.seat = room.players.length;
  room.players.push(socketB);
  socketB.join(room.code);

  room.match = new Match({
    mode: 'online',
    names: [room.players[0].data.name, room.players[1].data.name],
    characters: [room.players[0].data.characterId, room.players[1].data.characterId]
  });
  room.inputs = [U.emptyInput(), U.emptyInput()];
  room.started = true;
  room.ended = false;

  room.players.forEach(function (socket, seat) {
    socket.emit('match:found', {
      room: room.code,
      seat: seat,
      name: socket.data.name,
      opponentName: room.players[1 - seat].data.name,
      waitingOpponent: false
    });
  });

  io.to(room.code).emit('game:state', room.match.snapshot());

  room.interval = setInterval(function () {
    if (!room.match) return;
    room.match.step(room.inputs, DT);
    consumePressed(room.inputs[0]);
    consumePressed(room.inputs[1]);
    const events = room.match.drainEvents();
    if (events.length) room.pendingEvents.push.apply(room.pendingEvents, events);
    room.tick += 1;

    if (room.tick % STATE_EVERY === 0) {
      io.to(room.code).emit('game:state', room.match.snapshot());
      if (room.pendingEvents.length) {
        io.to(room.code).emit('game:events', room.pendingEvents.splice(0));
      }
    }

    if (room.match.phase === 'result' && !room.ended) {
      room.ended = true;
      io.to(room.code).emit('game:result', room.match.result);
    }
  }, 1000 / 60);
}

function destroyRoom(room, reason, loserSeat) {
  if (!room) return;
  if (room.interval) clearInterval(room.interval);
  if (room.started && !room.ended && room.match) {
    const winner = loserSeat === 0 ? 1 : 0;
    io.to(room.code).emit('game:result', {
      winner: winner,
      winnerName: room.players[winner] ? room.players[winner].data.name : 'P' + (winner + 1),
      loserName: room.players[loserSeat] ? room.players[loserSeat].data.name : 'P' + (loserSeat + 1),
      wins: room.match.wins.slice(),
      reason: reason || 'forfeit',
      mode: 'online'
    });
  }
  room.players.forEach(function (socket) {
    socket.leave(room.code);
    socket.data.room = null;
    socket.data.seat = -1;
    socket.emit('match:left', { reason: reason || 'left' });
  });
  rooms.delete(room.code);
}

io.on('connection', function (socket) {
  socket.data.name = 'Fighter' + Math.floor(Math.random() * 90 + 10);
  socket.data.characterId = 'tarin';
  socket.data.room = null;
  socket.data.seat = -1;

  socket.on('match:quick', function (payload) {
    socket.data.name = cleanName(payload && payload.name, socket.data.name);
    socket.data.characterId = cleanCharacter(payload && payload.characterId);
    const current = findRoomOf(socket);
    if (current) destroyRoom(current, 'left', current.players.indexOf(socket));
    if (waitingSocket && waitingSocket.connected && waitingSocket !== socket) {
      const partner = waitingSocket;
      waitingSocket = null;
      const code = makeCode();
      newRoom(partner, code);
      startRoom(rooms.get(code), socket);
    } else {
      waitingSocket = socket;
      socket.emit('match:waiting', { message: 'Đang tìm đối thủ...' });
    }
  });

  socket.on('match:create', function (payload) {
    socket.data.name = cleanName(payload && payload.name, socket.data.name);
    socket.data.characterId = cleanCharacter(payload && payload.characterId);
    const current = findRoomOf(socket);
    if (current) destroyRoom(current, 'left', current.players.indexOf(socket));
    if (waitingSocket === socket) waitingSocket = null;
    newRoom(socket, makeCode());
  });

  socket.on('match:join', function (payload) {
    socket.data.name = cleanName(payload && payload.name, socket.data.name);
    socket.data.characterId = cleanCharacter(payload && payload.characterId);
    const code = String(payload && payload.code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room || room.started) {
      socket.emit('match:error', { message: 'Không tìm thấy phòng hoặc phòng đã đầy.' });
      return;
    }
    const current = findRoomOf(socket);
    if (current && current !== room) destroyRoom(current, 'left', current.players.indexOf(socket));
    if (waitingSocket === socket) waitingSocket = null;
    startRoom(room, socket);
  });

  socket.on('game:input', function (input) {
    const room = findRoomOf(socket);
    if (!room || !room.started || !room.match) return;
    const seat = socket.data.seat;
    if (seat === 0 || seat === 1) room.inputs[seat] = mergeInput(room.inputs[seat], input);
  });

  socket.on('game:rematch', function () {
    const room = findRoomOf(socket);
    if (!room || !room.started || !room.match) return;
    const seat = socket.data.seat;
    if (seat < 0) return;
    room.rematchVotes.add(seat);
    if (room.rematchVotes.size < 2) {
      socket.emit('match:waitingRematch', { message: 'Đang chờ đối thủ bấm chơi lại...' });
      return;
    }
    room.rematchVotes.clear();
    room.match = new Match({
      mode: 'online',
      names: [room.players[0].data.name, room.players[1].data.name],
      characters: [room.players[0].data.characterId, room.players[1].data.characterId]
    });
    room.inputs = [U.emptyInput(), U.emptyInput()];
    room.pendingEvents = [];
    room.ended = false;
    io.to(room.code).emit('game:restart', room.match.snapshot());
    io.to(room.code).emit('game:state', room.match.snapshot());
  });

  socket.on('match:leave', function () {
    const room = findRoomOf(socket);
    if (room) destroyRoom(room, 'left', room.players.indexOf(socket));
    if (waitingSocket === socket) waitingSocket = null;
  });

  socket.on('disconnect', function () {
    if (waitingSocket === socket) waitingSocket = null;
    const room = findRoomOf(socket);
    if (room) destroyRoom(room, 'forfeit', room.players.indexOf(socket));
  });
});

if (require.main === module) {
  server.listen(PORT, function () {
    console.log('Dragon Combat 2D đang chạy: http://localhost:' + PORT);
  });
}

module.exports = { app: app, server: server, rooms: rooms };
