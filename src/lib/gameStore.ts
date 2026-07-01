import { writable, derived } from 'svelte/store';
import type { Player, Enemy, Item, Inventory, QuestStats } from './types/game';

const INITIAL_PLAYER: Player = {
    name: "Adventurer",
    coins: 10,
    health: 100,
    maxHealth: 100,
    hunger: 0,
    thirst: 0,
    energy: 100,
    level: 1,
    xp: 0,
    inventory: {},
    quest_stats: {
        enemy_defeated: 0,
        foods_eat: 0,
        stone_collected: 0,
        wood_collected: 0
    },
    items_durability: {
        "Stone Sword": 50,
        "Stone Axe": 50,
        "Stone Pickaxe": 50
    }
};

export const player = writable<Player>(INITIAL_PLAYER);

export const itemsForSale: { [name: string]: number } = {
    "Stone Sword": 30,
    "Stone Axe": 20,
    "Stone Pickaxe": 1,
    "Shield": 25,
    "Health Potion": 25,
    "Cooked Chicken": 10,
    "Bread": 5,
};

export const enemies: Enemy[] = [
    {
        name: "Wolf",
        health: 30,
        maxHealth: 30,
        description: "A wild wolf is growling at you!",
        damage: 10,
        xp: 20,
        coins: 15,
        level: 1
    },
    {
        name: "Gnoll",
        health: 25,
        maxHealth: 25,
        description: "A quick brown gnoll is angry to see you!",
        damage: 15,
        xp: 20,
        coins: 10,
        level: 1
    }
];

export const quests = {
    combat: [10, 20, 50, 100],
    mining: [10, 20, 50, 100]
};

// Game Actions
export const gameActions = {
    addLog: (msg: string) => {
        gameLogs.update(logs => [msg, ...logs].slice(0, 50));
    },

    gainXP: (amount: number) => {
        player.update(p => {
            let newXP = p.xp + amount;
            let newLevel = p.level;
            let newHealth = p.health;
            if (newXP >= p.level * 100) {
                newXP -= p.level * 100;
                newLevel += 1;
                newHealth = 100;
                gameActions.addLog(`You leveled up to level ${newLevel}!`);
            }
            return { ...p, xp: newXP, level: newLevel, health: newHealth };
        });
    },

    addItem: (itemName: string, qty = 1) => {
        player.update(p => {
            const newInv = { ...p.inventory };
            newInv[itemName] = (newInv[itemName] || 0) + qty;
            gameActions.addLog(`Added ${qty}x ${itemName} to inventory.`);
            return { ...p, inventory: newInv };
        });
    },

    removeItem: (itemName: string, qty = 1) => {
        player.update(p => {
            const newInv = { ...p.inventory };
            if (newInv[itemName]) {
                if (newInv[itemName] > qty) {
                    newInv[itemName] -= qty;
                } else {
                    delete newInv[itemName];
                }
            }
            return { ...p, inventory: newInv };
        });
    },

    consume: (itemName: string) => {
        player.update(p => {
            if (p.inventory[itemName]) {
                let { health, hunger, thirst, energy } = p;
                if (itemName === "Water Bottle") {
                    thirst = Math.max(0, thirst - 20);
                    energy = Math.min(100, energy + 5);
                    gameActions.addLog("You drank water and feel refreshed!");
                } else {
                    health = Math.min(100, health + 10);
                    hunger = Math.max(0, hunger - 15);
                    energy = Math.min(100, energy + 10);
                    gameActions.addLog(`You ate ${itemName} and gained energy!`);
                }
                gameActions.removeItem(itemName);
                gameActions.gainXP(5);
                return { ...p, health, hunger, thirst, energy };
            }
            return p;
        });
    },

    mining: (hours: number) => {
        player.update(p => {
            if (p.inventory["Stone Pickaxe"]) {
                const stone = Math.floor(Math.random() * 41) + 10;
                const coinsGained = stone / 2;
                gameActions.addLog(`Mined ${stone} stones and earned ${coinsGained} coins!`);

                // Durability
                const newDurability = { ...p.items_durability };
                newDurability["Stone Pickaxe"] -= 10;
                let newInv = { ...p.inventory };
                if (newDurability["Stone Pickaxe"] <= 0) {
                    gameActions.addLog("Oh no, your Stone Pickaxe is broken!");
                    delete newInv["Stone Pickaxe"];
                }

                return {
                    ...p,
                    coins: p.coins + coinsGained,
                    inventory: newInv,
                    items_durability: newDurability,
                    quest_stats: { ...p.quest_stats, stone_collected: p.quest_stats.stone_collected + stone }
                };
            } else {
                gameActions.addLog("You don't have a Pickaxe!");
                return p;
            }
        });
        gameActions.gainXP(10);
    },

    rest: (hours: number) => {
        player.update(p => {
            return {
                ...p,
                energy: Math.min(100, p.energy + (hours * 10)),
                health: Math.min(100, p.health + (hours * 10)),
                hunger: Math.min(100, p.hunger + hours),
                thirst: Math.min(100, p.thirst + (hours + 10))
            };
        });
        gameActions.addLog(`Rested for ${hours} hours.`);
    },

    buyItem: (itemName: string) => {
        const price = itemsForSale[itemName];
        player.update(p => {
            if (p.coins >= price) {
                gameActions.addLog(`Bought ${itemName} for ${price}c`);
                gameActions.addItem(itemName);
                return { ...p, coins: p.coins - price };
            } else {
                gameActions.addLog(`Not enough coins to buy ${itemName}`);
                return p;
            }
        });
    },

    sellItem: (itemName: string) => {
        const price = Math.floor(itemsForSale[itemName] / 2) || 0;
        player.update(p => {
            if (p.inventory[itemName]) {
                gameActions.addLog(`Sold ${itemName} for ${price}c`);
                gameActions.removeItem(itemName);
                return { ...p, coins: p.coins + price };
            }
            return p;
        });
    }
};

export const gameLogs = writable<string[]>([]);
