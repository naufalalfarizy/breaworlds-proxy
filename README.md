# Breaworlds Proxy

![Node.js](https://img.shields.io/badge/Node.js-CommonJS-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20Node.js-blue)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

A lightweight and extensible Node.js proxy for **Breaworlds** that lets you intercept traffic, forward packets, track live game state, and build custom tooling on top of the game protocol.

This project works by listening locally, accepting the game client's connection, and forwarding packets to the Breaworlds server while also processing selected packet types in real time. It is structured to make protocol exploration, packet inspection, and custom command development much easier.

---

## Features

- Local TCP proxy for Breaworlds traffic
- Packet stream parsing with length-based framing
- Bidirectional forwarding between client and server
- Live session tracking for:
  - inventory
  - world tiles
  - floating items
  - players in the current world
  - gems
  - moon rocks
- In-game chat command system
- Modular architecture for adding handlers, services, and commands
- Lightweight codebase with a simple entry point

---

## How it works

The proxy listens on:

```txt
127.0.0.1:1800
```

By mapping the Breaworlds game domain to localhost in your hosts file, the client connects to the proxy first. The proxy then opens its own connection to the remote Breaworlds server and relays traffic between both ends.

During forwarding, the project can inspect and handle specific packet types to keep a local session model updated. This makes it useful for building tooling around:

- packet inspection
- protocol analysis
- live world tracking
- custom in-game command handling
- gameplay-related utilities

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Point the Breaworlds domain to localhost

Add this line to your hosts file:

```txt
127.0.0.1 game.breaworldsgame.com
```

### 3. Start the proxy

```bash
node .
```

When running successfully, it will listen on:

```txt
127.0.0.1:1800
```

---

## Project Structure

```txt
src/
├── commands/       # Chat-based command modules
├── core/           # Packet stream and proxy connection logic
├── game/           # Session and game state models
│   └── models/     # Inventory, world, and player models
├── handlers/       # Client/server packet event registration
├── services/       # Chat, commands, inventory, player, and world services
└── index.js        # Application entry point
```

---

## Command System

Commands are sent through in-game chat using the `//` prefix.

Example:

```txt
//help
```

Current built-in command:

- `//help` — displays the available commands

The command loader automatically reads files from `src/commands`, so adding new commands is straightforward.

---

## Packet Handling

The proxy currently processes several packet types to maintain session state while still forwarding them to the client.

Handled areas include:

- outgoing chat messages
- inventory synchronization
- world enter/reset events
- full tile loading
- tile updates
- floating item creation/removal
- player movement and removal
- player appearance/state data
- gem updates
- moon rock updates

This allows the project to keep an up-to-date local representation of the current session without interrupting normal packet flow.

---

## Session State

The local session currently tracks:

### Inventory
Stores item entries with:

- item id
- item count
- equipped part slot

### Account
Tracks:

- gems
- moon rocks

### World
Tracks:

- world width and height
- tile data
- floating items
- active players in the world

### Player data
Tracks fields such as:

- position
- username
- skin color
- gender
- badge ids
- equipment
- effects
- health
- guild flag
- visibility and state flags
- movement stats

---

## Development

The codebase is intentionally split into small modules so features can be extended without changing the whole proxy.

### Core flow

- `src/index.js` starts the local TCP server
- `ProxyConnection` creates the local and remote packet streams
- `PacketStream` handles packet framing and sending
- handlers register packet listeners for client and server traffic
- services update session state or execute behavior based on those packets

### Adding a new command

Create a new file in `src/commands`:

```js
module.exports = {
    name: "example",
    aliases: [],

    execute({ session, args }) {
        session.connection.chatService.sendConsoleMessage("Example command executed.");
    }
};
```

Then use it in-game with:

```txt
//example
```

### Adding a new packet handler

You can register new packet listeners in:

- `src/handlers/client.js`
- `src/handlers/server.js`

Typical pattern:

```js
connection.on("server:TYPE_ID", (packet) => {
    // handle packet here
    connection.local.send(TYPE_ID, packet);
});
```

### Extending world or player logic

For more advanced behavior, add logic inside the relevant services:

- `ChatService`
- `CommandService`
- `InventoryService`
- `PlayerService`
- `WorldService`

These services already provide a clean place for session-aware functionality, making them the best place to add parsing, automation, or custom state management.

---

## Example Use Cases

This project can be used for:

- protocol exploration
- packet debugging
- live state inspection
- command-based tooling
- experimentation with Breaworlds-related utilities
- building custom features on top of intercepted game traffic

---

## Requirements

- Node.js
- Access to a system hosts file
- A Breaworlds client connecting through localhost

---

## Notes

This project is intended for learning, experimentation, and development purposes.

---

## License

MIT
