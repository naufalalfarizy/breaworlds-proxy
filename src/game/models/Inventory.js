class Inventory {
    constructor() {
        this.items = [];
    }

    setItems(items) {
        this.items = items;
    }

    clear() {
        this.items = [];
    }

    isEquipped(id) {
        return this.items.some(
            item => item.id == id && item.part != 0
        );
    }
}

module.exports = Inventory;