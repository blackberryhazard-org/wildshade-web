<script lang="ts">
    import { gameActions, enemies } from '../gameStore';
    import Icon from '@iconify/svelte';

    export let onEncounter: (type: string, data?: any) => void;

    function explore() {
        const encounterType = ["food", "enemy", "loot", "nothing"][Math.floor(Math.random() * 4)];

        if (encounterType === "food") {
            const food = ["Apple", "Chicken", "Meat"][Math.floor(Math.random() * 3)];
            gameActions.addItem(food);
            gameActions.gainXP(10);
            gameActions.addLog(`You found an ${food}!`);
        } else if (encounterType === "enemy") {
            const enemy = { ...enemies[Math.floor(Math.random() * enemies.length)] };
            onEncounter('enemy', enemy);
        } else if (encounterType === "loot") {
            const loot = ["Gold Ring", "Silver Gauntlet", "Old Map"][Math.floor(Math.random() * 3)];
            gameActions.addItem(loot);
            gameActions.addLog(`You found a ${loot}!`);
        } else {
            gameActions.addLog("You explored the wilderness but found nothing.");
        }
    }
</script>

<div class="flex flex-col items-center justify-center h-full p-8 max-w-2xl mx-auto">
    <div class="w-full aspect-video bg-surface-low border border-white/5 mb-8 flex items-center justify-center relative overflow-hidden">
        <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: url('https://www.transparenttextures.com/patterns/carbon-fibre.png');"></div>
        <Icon icon="mdi:forest" width="128" class="text-primary opacity-20" />
        <div class="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
                <h2 class="text-3xl font-bold uppercase tracking-tighter">Wilderness</h2>
                <p class="text-on-surface-variant text-sm">Dangerous territory ahead.</p>
            </div>
            <div class="text-xs font-bold bg-primary/10 text-primary px-3 py-1 uppercase tracking-widest border border-primary/20">Active Zone</div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        <button class="btn-primary flex items-center justify-center gap-2 h-16" on:click={explore}>
            <Icon icon="mdi:magnify" width="24" />
            <span class="text-lg">Explore Area</span>
        </button>
        <button class="btn-secondary flex items-center justify-center gap-2 h-16">
            <Icon icon="mdi:scroll-text" width="24" />
            <span class="text-lg">Check Quests</span>
        </button>
    </div>
</div>
