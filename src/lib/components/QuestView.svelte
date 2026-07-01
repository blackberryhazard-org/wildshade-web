<script lang="ts">
    import { player, quests } from '../gameStore';
    import Icon from '@iconify/svelte';

    $: stats = $player.quest_stats;

    function getProgress(current: number, target: number) {
        return Math.min(100, (current / target) * 100);
    }
</script>

<div class="p-8 max-w-4xl mx-auto h-full overflow-y-auto">
    <div class="mb-12">
        <h2 class="text-3xl font-bold uppercase tracking-tighter">Active Quests</h2>
        <p class="text-on-surface-variant text-sm">Complete tasks to earn rewards and prestige.</p>
    </div>

    <div class="space-y-12">
        <!-- Combat Section -->
        <div>
            <div class="flex items-center gap-4 mb-6">
                <div class="w-10 h-10 bg-error/10 text-error flex items-center justify-center">
                    <Icon icon="mdi:sword-cross" width="20" />
                </div>
                <h3 class="text-lg font-bold uppercase tracking-tight">Combat Mastery</h3>
            </div>

            <div class="space-y-4">
                {#each quests.combat as target}
                    <div class="card p-6 {stats.enemy_defeated >= target ? 'opacity-50 grayscale' : ''}">
                        <div class="flex justify-between items-end mb-4">
                            <div>
                                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">Objective</div>
                                <div class="text-xl font-bold">Defeat {target} Enemies</div>
                            </div>
                            <div class="text-right">
                                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">Status</div>
                                <div class="font-bold {stats.enemy_defeated >= target ? 'text-primary' : 'text-on-surface'}">
                                    {stats.enemy_defeated} / {target}
                                </div>
                            </div>
                        </div>
                        <div class="h-2 bg-white/5 border border-white/5">
                            <div class="h-full bg-error transition-all duration-500" style="width: {getProgress(stats.enemy_defeated, target)}%"></div>
                        </div>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Mining Section -->
        <div>
            <div class="flex items-center gap-4 mb-6">
                <div class="w-10 h-10 bg-blue-400/10 text-blue-400 flex items-center justify-center">
                    <Icon icon="mdi:pickaxe" width="20" />
                </div>
                <h3 class="text-lg font-bold uppercase tracking-tight">Master Miner</h3>
            </div>

            <div class="space-y-4">
                {#each quests.mining as target}
                    <div class="card p-6 {stats.stone_collected >= target ? 'opacity-50 grayscale' : ''}">
                        <div class="flex justify-between items-end mb-4">
                            <div>
                                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">Objective</div>
                                <div class="text-xl font-bold">Collect {target} Stones</div>
                            </div>
                            <div class="text-right">
                                <div class="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">Status</div>
                                <div class="font-bold {stats.stone_collected >= target ? 'text-primary' : 'text-on-surface'}">
                                    {stats.stone_collected} / {target}
                                </div>
                            </div>
                        </div>
                        <div class="h-2 bg-white/5 border border-white/5">
                            <div class="h-full bg-blue-400 transition-all duration-500" style="width: {getProgress(stats.stone_collected, target)}%"></div>
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </div>
</div>
