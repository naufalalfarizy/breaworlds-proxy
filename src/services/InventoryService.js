class InventoryService {
    constructor(session) {
        this.session = session;
    }

    handleInventory(data) {
        const items = [];

        let offset = 0;

        while (offset < data.length) {
            const id = data.readUInt16LE(offset);
            offset += 2;

            const count = data.readUInt16LE(offset);
            offset += 2;

            const part = data.readUInt16LE(offset);
            offset += 2;

            items.push({
                id,
                count,
                part
            });
        }

        this.session.inventory.setItems(items);
    }
}

module.exports = InventoryService;