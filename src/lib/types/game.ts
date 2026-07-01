export interface Item {
    name: string;
    price: number;
    durability?: number;
}

export interface Inventory {
    [itemName: string]: number;
}

export interface Enemy {
    name: string;
    health: number;
    maxHealth: number;
    description: string;
    damage: number;
    xp: number;
    coins: number;
    level: number;
}

export interface QuestStats {
    enemy_defeated: number;
    foods_eat: number;
    stone_collected: number;
    wood_collected: number;
}

export interface Player {
    name: string;
    coins: number;
    health: number;
    maxHealth: number;
    hunger: number;
    thirst: number;
    energy: number;
    level: number;
    xp: number;
    inventory: Inventory;
    quest_stats: QuestStats;
    items_durability: { [itemName: string]: number };
}
