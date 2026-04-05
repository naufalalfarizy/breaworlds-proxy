module.exports = {
    name: "help",
    aliases: [],

    execute({ session }) {
        session.connection.chatService.sendConsoleMessage("Available commands: //help");
    }
};