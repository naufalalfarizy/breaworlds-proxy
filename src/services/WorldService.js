const Player = require("../game/models/Player");

class WorldService {
    constructor(session) {
        this.world = session.world;
    }

    handleWorldEnter(packet) {
        let offset = 0;

        const isSuccess = packet.readUint8(offset);
        offset += 1;

        const message = packet.toString("utf-8", offset);

        if (isSuccess)
            this.world.reset();
    }

    loadTiles(packet) {
        let offset = 0;

        const width = packet.readUInt16LE(offset);
        offset += 2;

        const height = packet.readUInt16LE(offset);
        offset += 2;

        this.world.initialize(width, height);

        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const background = packet.readUInt16LE(offset);
                offset += 2;

                const foreground = packet.readUInt16LE(offset);
                offset += 2;

                const properties = packet.readUInt16LE(offset);
                offset += 2;

                const reference = packet.readUint16LE(offset);
                offset += 2;

                this.world.setTile(x, y, {
                    x,
                    y,
                    background,
                    foreground,
                    properties,
                    reference
                });
            }
        }
    }

    handleTileUpdate(packet) {
        let offset = 0;

        const x = packet.readUInt16LE(offset);
        offset += 2;

        const y = packet.readUInt16LE(offset);
        offset += 2;

        const flag = packet.readUInt16LE(offset);
        offset += 2;

        const id = packet.readUInt16LE(offset);
        offset += 2;

        if (!this.world.inBounds(x, y))
            return;

        const layerMap = {
            1: "background",
            2: "foreground",
            3: "properties",
            4: "reference"
        };

        const layer = layerMap[flag];
        if (!layer)
            return;

        this.world.updateTileLayer(x, y, layer, id);
    }

    handleFloatingItem(packet) {
        let offset = 0;

        const isDestroyed = packet.readUInt8(offset);
        offset += 1;

        const id = packet.readUInt16LE(offset);
        offset += 2;

        const count = packet.readUInt16LE(offset);
        offset += 2;

        const x = packet.readUInt16LE(offset);
        offset += 2;

        const y = packet.readUInt16LE(offset);
        offset += 2;

        if (!isDestroyed) {
            this.world.addItem({ id, count, x, y });
        } else {
            this.world.removeItem(
                item =>
                    item.id == id &&
                    item.count == count &&
                    item.x == x &&
                    item.y == y
            );
        }
    }

    handlePlayerState(packet) {
        let offset = 0;

        const id = packet.readInt32LE(offset);
        offset += 4;

        const isLeaving = packet.readUint8(offset);
        offset += 1;

        if (!isLeaving) {
            const x = packet.readUint16LE(offset);
            offset += 2;

            const y = packet.readUInt16LE(offset);
            offset += 2;

            const existingPlayer = this.world.getPlayer(id);

            if (existingPlayer) {
                existingPlayer.setPosition(x, y);
            } else {
                const player = new Player(id, x, y);
                this.world.setPlayer(player);
            }
        } else {
            this.world.removePlayer(id);
        }
    }

    handlePlayerAppearance(packet) {
        let offset = 0;

        const id = packet.readInt32LE(offset);
        offset += 4;

        const player = this.world.getPlayer(id);
        
        if (!player)
            return;

        player.skinColor.red = packet.readUint16LE(offset);
        offset += 2;

        player.skinColor.green = packet.readUint16LE(offset);
        offset += 2;

        player.skinColor.blue = packet.readUint16LE(offset);
        offset += 2;

        player.skinColor.alpha = packet.readUint16LE(offset);
        offset += 2;

        player.gender = packet.readUint8(offset);
        offset += 1;

        player.accountBadgeId = packet.readUint16LE(offset);
        offset += 2;

        player.maxJumps = packet.readUint16LE(offset);
        offset += 2;

        const usernameEnd = packet.indexOf(0, offset);
        player.username = packet.toString("utf-8", offset, usernameEnd);
        offset = usernameEnd + 1;

        for (let i = 0; i < 15; i++) {
            player.equipment[i] = packet.readUint16LE(offset);
            offset += 2;
        }

        for (let i = 0; i < 6; i++) {
            player.effects[i] = packet.readUint16LE(offset);
            offset += 2;
        }

        player.health = packet.readUint16LE(offset);
        offset += 2;

        player.guildFlagId = packet.readUint16LE(offset);
        offset += 2;

        player.isVisible = packet.readUint8(offset) == 1;
        offset += 1;

        player.isNoclipEnabled = packet.readUint8(offset) == 1;
        offset += 1;

        player.isFrozen = packet.readUint8(offset) == 1;
        offset += 1;

        player.isVip = packet.readUint8(offset) == 1;
        offset += 1;

        player.jumpSpeed = packet.readUint16LE(offset);
        offset += 2;

        player.walkSpeed = packet.readUint16LE(offset);
        offset += 2;

        player.isChanging = packet.readUint8(offset) == 1;
        offset += 1;

        player.chatBubbleStyle = packet.readUint16LE(offset);
        offset += 2;

        player.authorityBadgeId = packet.readUint16LE(offset);
    }
}

module.exports = WorldService;