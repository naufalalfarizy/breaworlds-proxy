class ChatService {
    constructor(session, commandService) {
        this.session = session;
        this.commandService = commandService;
    }

    handleSendMessage(packet) {
        const length = packet.readUInt8(0);
        const message = packet.slice(1, 1 + length).toString("utf-8");

        if (!message.startsWith("//")) {
            this.session.connection.remote.send(4, packet);
            return;
        }

        const isHandled = this.commandService.execute(message);

        if (!isHandled)
            this.session.connection.remote.send(4, packet);
    }

    sendConsoleMessage(message) {
        const messageBuffer = Buffer.from(message + "\0", "utf-8");
        this.session.connection.local.send(4, messageBuffer);
    }
}

module.exports = ChatService;