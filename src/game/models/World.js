class World {
    constructor() {
        this.width = 0;
        this.height = 0;

        this.tiles = [];
        this.items = [];
        this.players = new Map();
    }

    initialize(width, height) {
        this.width = width;
        this.height = height;
        this.tiles = new Array(width * height);
    }

    reset() {
        this.width = 0;
        this.height = 0;

        this.tiles = [];
        this.items = [];
        this.localPlayer = null;
        this.players = new Map();
    }

    getIndex(x, y) {
        return y + x * this.height;
    }

    inBounds(x, y) {
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
    }

    getTile(x, y) {
        if (!this.inBounds(x, y))
            return null;
        return this.tiles[this.getIndex(x, y)];
    }

    setTile(x, y, tile) {
        if (!this.inBounds(x, y))
            return;
        this.tiles[this.getIndex(x, y)] = tile;
    }

    updateTileLayer(x, y, layer, value) {
        const tile = this.getTile(x, y);
        if (!tile)
            return;

        tile[layer] = value;
    }

    addItem(item) {
        this.items.push(item);
    }

    removeItem(matchFn) {
        this.items = this.items.filter(i => !matchFn(i));
    }

    setPlayer(player) {
        this.players.set(player.id, player);
    }

    removePlayer(id) {
        this.players.delete(id);
    }

    getPlayer(id) {
        return this.players.get(id);
    }
}

module.exports = World;