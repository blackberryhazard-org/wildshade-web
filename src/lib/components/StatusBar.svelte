<script lang="ts">
    import { player } from '../gameStore';
    import Icon from '@iconify/svelte';

    $: p = $player;
</script>

<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-4 bg-surface-container border-b border-white/5">
    <div class="flex items-center gap-3">
        <div class="p-2 bg-primary/10 text-primary">
            <Icon icon="mdi:account" width="24" />
        </div>
        <div>
            <div class="text-xs text-on-surface-variant uppercase tracking-wider font-bold">Level {p.level}</div>
            <div class="font-bold text-on-surface">{p.name}</div>
        </div>
    </div>

    <div class="flex flex-col justify-center">
        <div class="flex justify-between text-xs mb-1">
            <span class="text-error font-bold uppercase">Health</span>
            <span>{p.health}/{p.maxHealth}</span>
        </div>
        <div class="h-1 bg-white/5 overflow-hidden">
            <div class="h-full bg-error transition-all" style="width: {(p.health / p.maxHealth) * 100}%"></div>
        </div>
    </div>

    <div class="flex flex-col justify-center">
        <div class="flex justify-between text-xs mb-1">
            <span class="text-orange-400 font-bold uppercase">Hunger</span>
            <span>{p.hunger}/100</span>
        </div>
        <div class="h-1 bg-white/5 overflow-hidden">
            <div class="h-full bg-orange-400 transition-all" style="width: {p.hunger}%"></div>
        </div>
    </div>

    <div class="flex flex-col justify-center">
        <div class="flex justify-between text-xs mb-1">
            <span class="text-blue-400 font-bold uppercase">Thirst</span>
            <span>{p.thirst}/100</span>
        </div>
        <div class="h-1 bg-white/5 overflow-hidden">
            <div class="h-full bg-blue-400 transition-all" style="width: {p.thirst}%"></div>
        </div>
    </div>

    <div class="flex flex-col justify-center">
        <div class="flex justify-between text-xs mb-1">
            <span class="text-yellow-400 font-bold uppercase">Energy</span>
            <span>{p.energy}/100</span>
        </div>
        <div class="h-1 bg-white/5 overflow-hidden">
            <div class="h-full bg-yellow-400 transition-all" style="width: {p.energy}%"></div>
        </div>
    </div>

    <div class="flex items-center gap-3 justify-end">
        <div class="text-right">
            <div class="text-xs text-on-surface-variant uppercase tracking-wider font-bold">Coins</div>
            <div class="font-bold text-primary">{p.coins}c</div>
        </div>
        <div class="p-2 bg-primary/10 text-primary">
            <Icon icon="mdi:currency-usd" width="24" />
        </div>
    </div>
</div>
