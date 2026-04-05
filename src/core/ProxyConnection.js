const { EventEmitter } = require("events")
const net = require("net");

const PacketStream = require("./PacketStream");
const Session = require("../game/Session");
const ChatService = require("../services/ChatService");
const CommandService = require("../services/CommandService");
const InventoryService = require("../services/InventoryService");
const PlayerService = require("../services/PlayerService");
const WorldService = require("../services/WorldService");

const registerClientHandlers = require("../handlers/client");
const registerServerHandlers = require("../handlers/server");

class ProxyConnection extends EventEmitter {
    constructor(localSocket) {
        super();

        this._isDestroyed = false;

        this.local = new PacketStream(localSocket);

        this.remoteSocket = net.createConnection({
            host: "104.194.152.140",
            port: 1800
        });

        this.remote = new PacketStream(this.remoteSocket);

        this.session = new Session(this);

        this.chatService = new ChatService(this.session, new CommandService(this.session));
        this.inventoryService = new InventoryService(this.session);
        this.playerService = new PlayerService(this.session);
        this.worldService = new WorldService(this.session);

        this.setup();

        registerClientHandlers(this);
        registerServerHandlers(this);
    }

    setup() {
        this.local.on("data", (type, packet) => {
            const eventName = `client:${type}`;
            if (!this.emit(eventName, packet))
                this.remote.send(type, packet);
        });
        this.remote.on("data", (type, packet) => {
            const eventName = `server:${type}`;
            if (!this.emit(eventName, packet))
                this.local.send(type, packet);
        });

        const cleanup = () => this.cleanup();

        this.local.on("error", cleanup);
        this.remote.on("error", cleanup);

        this.local.on("close", cleanup);
        this.remote.on("close", cleanup);
    }

    cleanup() {
        if (this._isDestroyed)
            return;

        this._isDestroyed = true;

        this.local.destroy();
        this.remote.destroy();

        this.removeAllListeners();
    }
}

module.exports = ProxyConnection;