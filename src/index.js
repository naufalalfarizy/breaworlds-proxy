const net = require("net");
const { EventEmitter } = require("events");

const ProxyConnection = require("./core/ProxyConnection");

const server = net.createServer((socket) => {
    const connection = new ProxyConnection(socket);
});

server.listen(1800, "127.0.0.1", () => {
    console.log("Listening to 127.0.0.1:1800");
});
