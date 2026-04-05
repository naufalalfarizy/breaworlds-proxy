class Player {
    constructor(id, x, y) {
        this.id = id;
        this.x = x;
        this.y = y;

        this.skinColor = {
            red: 0,
            green: 0,
            blue: 0,
            alpha: 0
        };
        this.gender = 0;
        this.accountBadgeId = 0;
        this.maxJumps = 0;
        this.username = "";
        this.equipment = new Array(15).fill(0);
        this.effects = new Array(6).fill(0);
        this.health = 0;
        this.guildFlagId = 0;
        this.isVisible = false;
        this.isNoclipEnabled = false;
        this.isFrozen = false;
        this.isVip = false;
        this.jumpSpeed = 0;
        this.walkSpeed = 0;
        this.isChanging = false;
        this.chatBubbleStyle = 0;
        this.authorityBadgeId = 0;
    }

    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }
}

module.exports = Player;