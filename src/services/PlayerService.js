class PlayerService {
    constructor(session) {
        this.session = session;
    }

    handleGemUpdate(data) {
        let offset = 0;

        const totalGems = data.readInt32LE(offset);
        offset += 4;

        const delta = data.readInt32LE(offset);

        this.session.account.gems = totalGems;
    }

    handleMoonRockUpdate(data) {
        const totalMoonRocks = data.readInt32LE(0);

        this.session.account.moonRocks = totalMoonRocks;
    }
}

module.exports = PlayerService;