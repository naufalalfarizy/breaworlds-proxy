module.exports = function registerServerHandlers(connection) {
    const inventoryService = connection.inventoryService;
    const playerService = connection.playerService;
    const worldService = connection.worldService;
    
    connection.on("server:6", (packet) => {
        inventoryService.handleInventory(packet);
        connection.local.send(6, packet);
    });

    connection.on("server:8", (packet) => {
        worldService.handleWorldEnter(packet);
        connection.local.send(8, packet);
    });

    connection.on("server:10", (packet) => {
        worldService.loadTiles(packet);
        connection.local.send(10, packet);
    });

    connection.on("server:11", (packet) => {
        worldService.handleTileUpdate(packet);
        connection.local.send(11, packet);
    });

    connection.on("server:12", (packet) => {
        worldService.handleFloatingItem(packet);
        connection.local.send(12, packet);
    });

    connection.on("server:13", (packet) => {
        worldService.handlePlayerState(packet);
        connection.local.send(13, packet);
    });

    connection.on("server:14", (packet) => {
        worldService.handlePlayerAppearance(packet);
        connection.local.send(14, packet);
    });
    
    connection.on("server:16", (packet) => {
        playerService.handleGemUpdate(packet);
        connection.local.send(16, packet);
    });

    connection.on("server:38", (packet) => {
        playerService.handleMoonRockUpdate(packet);
        connection.local.send(38, packet);
    });
};