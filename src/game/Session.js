const Inventory = require("./models/Inventory");
const World = require("./models/World");

class Session {
    constructor(connection) {
        this.connection = connection;

        this.inventory = new Inventory();
        this.world = new World();
        this.account = {
            gems: 0,
            moonRocks: 0
        }
    }
};

module.exports = Session;