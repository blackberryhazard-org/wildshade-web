<script lang="ts">
    import { player, gameActions } from '../gameStore';
    import type { Enemy } from '../types/game';
    import Icon from '@iconify/svelte';

    export let enemy: Enemy;
    export let onEnd: () => void;

    let combatLogs: string[] = [`A ${enemy.name} appears! ${enemy.description}`];
    let isEscaped = false;

    function addLog(msg: string) {
        combatLogs = [msg, ...combatLogs];
    }

    function attack() {
        const damage = Math.floor(Math.random() * 11) + 10;
        enemy.health -= damage;
        addLog(`You hit ${enemy.name} for ${damage} damage!`);

        if (enemy.health <= 0) {
            enemy.health = 0;
            addLog(`You defeated ${enemy.name}!`);
            gameActions.gainXP(enemy.xp);
            player.update(p => ({
                ...p,
                coins: p.coins + enemy.coins,
                hunger: Math.min(100, p.hunger + (Math.floor(Math.random() * 6) + 5)),
                thirst: Math.min(100, p.thirst + (Math.floor(Math.random() * 6) + 5)),
                quest_stats: { ...p.quest_stats, enemy_defeated: p.quest_stats.enemy_defeated + 1 }
            }));
            setTimeout(onEnd, 2000);
            return;
        }

        enemyAttack();
    }

    function defend() {
        const enemyDmg = Math.max(0, (Math.floor(Math.random() * 11) + (enemy.damage - 5)) - (Math.floor(Math.random() * 8) + 3));
        player.update(p => ({ ...p, health: Math.max(0, p.health - enemyDmg) }));
        addLog(`You defend. You take ${enemyDmg} damage.`);

        if ($player.health <= 0) {
            addLog("You have been defeated!");
            setTimeout(() => location.reload(), 3000);
            return;
        }
    }

    function run() {
        if (Math.random() > 0.5) {
            addLog("You successfully escaped!");
            setTimeout(onEnd, 1000);
        } else {
            addLog(`${enemy.name} is blocking your way!`);
            enemyAttack();
        }
    }

    function enemyAttack() {
        const damage = Math.floor(Math.random() * 11) + (enemy.damage - 5);
        player.update(p => ({ ...p, health: Math.max(0, p.health - damage) }));
        addLog(`${enemy.name} attacks you for ${damage} damage!`);

        if ($player.health <= 0) {
            addLog("You have been defeated!");
            setTimeout(() => location.reload(), 3000);
        }
    }
</script>

<div class="flex flex-col h-full p-8 max-w-4xl mx-auto gap-8">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center flex-grow">
        <!-- Player Side -->
        <div class="flex flex-col items-center gap-4">
            <div class="w-48 h-48 bg-surface-low border border-white/5 flex items-center justify-center relative">
                 <Icon icon="mdi:sword-cross" width="64" class="text-primary opacity-50" />
                 <div class="absolute bottom-0 left-0 right-0 p-2 bg-black/50 text-center font-bold text-xs uppercase">Player</div>
            </div>
            <div class="w-full h-4 bg-white/5 border border-white/10">
                <div class="h-full bg-error" style="width: {$player.health}%"></div>
            </div>
            <div class="text-sm font-bold uppercase tracking-widest text-on-surface-variant">{$player.health} / 100 HP</div>
        </div>

        <!-- Enemy Side -->
        <div class="flex flex-col items-center gap-4">
            <div class="w-48 h-48 bg-surface-low border border-white/5 flex items-center justify-center relative">
                 <Icon icon="mdi:ghost" width="64" class="text-error opacity-50" />
                 <div class="absolute bottom-0 left-0 right-0 p-2 bg-black/50 text-center font-bold text-xs uppercase">{enemy.name}</div>
            </div>
            <div class="w-full h-4 bg-white/5 border border-white/10">
                <div class="h-full bg-error" style="width: {(enemy.health / enemy.maxHealth) * 100}%"></div>
            </div>
            <div class="text-sm font-bold uppercase tracking-widest text-on-surface-variant">{enemy.health} / {enemy.maxHealth} HP</div>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 h-48">
        <div class="grid grid-cols-2 gap-2">
            <button class="btn-primary h-full flex items-center justify-center gap-2" on:click={attack} disabled={enemy.health <= 0}>
                <Icon icon="mdi:sword" width="20" />
                <span class="uppercase">Attack</span>
            </button>
            <button class="btn-secondary h-full flex items-center justify-center gap-2" on:click={defend} disabled={enemy.health <= 0}>
                <Icon icon="mdi:shield" width="20" />
                <span class="uppercase">Defend</span>
            </button>
            <button class="btn-ghost border border-white/10 h-full flex items-center justify-center gap-2 col-span-2" on:click={run} disabled={enemy.health <= 0}>
                <Icon icon="mdi:run-fast" width="20" />
                <span class="uppercase">Run Away</span>
            </button>
        </div>

        <div class="bg-surface-low border border-white/5 p-4 overflow-y-auto font-mono text-xs">
            {#each combatLogs as log}
                <div class="mb-1 border-l-2 border-primary/20 pl-2 text-on-surface-variant">
                    <span class="text-primary/40 mr-2">>></span> {log}
                </div>
            {/each}
        </div>
    </div>
</div>
