module.exports = function registerClientHandlers(connection) {
    connection.on("client:4", (packet) => {
        connection.chatService.handleSendMessage(packet);
    });
};