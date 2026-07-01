<script lang="ts">
    import { gameActions } from '../gameStore';
    import Icon from '@iconify/svelte';

    let hours = 1;
    let isMining = false;

    function startMining() {
        isMining = true;
        setTimeout(() => {
            gameActions.mining(hours);
            isMining = false;
        }, 1500);
    }
</script>

<div class="flex flex-col items-center justify-center h-full p-8 max-w-2xl mx-auto">
    <div class="w-full card mb-8 flex flex-col items-center p-12 gap-6">
        <div class="p-6 bg-primary/5 text-primary">
            <Icon icon="mdi:pickaxe" width="64" class={isMining ? 'animate-bounce' : ''} />
        </div>
        <div class="text-center">
            <h2 class="text-3xl font-bold uppercase tracking-tighter mb-2">Deep Caves</h2>
            <p class="text-on-surface-variant max-w-sm">Gather stones and sell them for profit. Requires a Stone Pickaxe.</p>
        </div>

        <div class="w-full max-w-xs">
            <span class="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 text-center">Duration (Hours)</span>
            <div class="flex items-center gap-4">
                <button class="btn-ghost border border-white/10 w-12 h-12 flex items-center justify-center font-bold" on:click={() => hours = Math.max(1, hours - 1)}>-</button>
                <div class="flex-grow text-2xl font-bold text-center border-b border-primary/20 pb-2">{hours}</div>
                <button class="btn-ghost border border-white/10 w-12 h-12 flex items-center justify-center font-bold" on:click={() => hours = Math.min(12, hours + 1)}>+</button>
            </div>
        </div>

        <button class="btn-primary w-full max-w-xs h-14 flex items-center justify-center gap-3" on:click={startMining} disabled={isMining}>
            <Icon icon="mdi:hammer-sickle" width="24" />
            <span class="text-lg uppercase tracking-tight">{isMining ? 'Mining...' : 'Start Mining'}</span>
        </button>
    </div>

    <div class="grid grid-cols-2 gap-4 w-full text-xs font-mono">
        <div class="p-4 bg-surface-low border border-white/5">
            <div class="text-on-surface-variant uppercase mb-1">Energy Cost</div>
            <div class="text-primary font-bold">{hours * 5} Energy</div>
        </div>
        <div class="p-4 bg-surface-low border border-white/5 text-right">
            <div class="text-on-surface-variant uppercase mb-1">Est. Profit</div>
            <div class="text-primary font-bold">~{hours * 15} Coins</div>
        </div>
    </div>
</div>
