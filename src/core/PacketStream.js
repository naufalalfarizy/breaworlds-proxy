const { Buffer } = require("buffer");
const { EventEmitter } = require("events");

class PacketStream extends EventEmitter {
    constructor(socket) {
        super();
        
        this.socket = socket;
        this.buffer = Buffer.alloc(0);

        socket.on("data", this.onHandleData.bind(this));
        socket.on("drain", () => this.emit("drain"));
        socket.on("close", () => this.emit("close"));
        socket.on("error", (err) => this.emit("error", err));
    }

    onHandleData(data) {
        this.buffer = Buffer.concat([this.buffer, data]);

        while (this.buffer.length >= 2) {
            const length = this.buffer.readUInt16LE(0);

            if (this.buffer.length < length)
                break;

            const packet = this.buffer.slice(0, length);
            this.buffer = this.buffer.slice(length);

            const type = packet.readUInt16LE(2);

            this.emit("data", type.toString(), packet.slice(4, length));
        }
    }

    send(type, payload = Buffer.alloc(0)) {
        if (!Buffer.isBuffer(payload))
            payload = Buffer.from(payload);

        const length = 4 + payload.length;
        const packet = Buffer.allocUnsafe(length);

        let offset = 0;

        packet.writeUInt16LE(length, offset);
        offset += 2;

        packet.writeUInt16LE(type, offset);
        offset += 2;

        payload.copy(packet, offset);

        if (!this.socket.write(packet))
            this.socket.pause();
    }

    resume() {
        this.socket.resume();
    }

    destroy() {
        this.socket.destroy();
    }
}

module.exports = PacketStream;