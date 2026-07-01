<script lang="ts">
    import { player, gameActions, itemsForSale } from '../gameStore';
    import Icon from '@iconify/svelte';

    $: p = $player;
    const saleItems = Object.entries(itemsForSale);

    function buy(item: string) {
        gameActions.buyItem(item);
    }

    function sell(item: string) {
        gameActions.sellItem(item);
    }
</script>

<div class="p-8 max-w-5xl mx-auto h-full overflow-y-auto">
    <div class="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
        <div>
            <h2 class="text-3xl font-bold uppercase tracking-tighter">Trading Post</h2>
            <p class="text-on-surface-variant text-sm">Purchase gear and sell your findings.</p>
        </div>
        <div class="flex items-center gap-2 bg-primary/10 px-4 py-2 border border-primary/20">
            <span class="text-xs font-bold uppercase tracking-widest text-primary/70">Balance:</span>
            <span class="font-bold text-primary">{p.coins}c</span>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Buy Section -->
        <div>
            <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6 flex items-center gap-2">
                <Icon icon="mdi:arrow-down-bold-box" /> Buy Items
            </h3>
            <div class="space-y-2">
                {#each saleItems as [name, price]}
                    <div class="flex items-center justify-between p-4 bg-surface-low border border-white/5 hover:border-primary/20 transition-all group">
                        <div class="flex items-center gap-4">
                            <span class="font-bold uppercase tracking-tight text-sm">{name}</span>
                            <span class="text-xs font-bold text-primary">{price}c</span>
                        </div>
                        <button class="btn-primary h-8 px-4 text-xs uppercase" on:click={() => buy(name)}>Buy</button>
                    </div>
                {/each}
            </div>
        </div>

        <!-- Sell Section -->
        <div>
            <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6 flex items-center gap-2">
                <Icon icon="mdi:arrow-up-bold-box" /> Sell Items
            </h3>
            <div class="space-y-2">
                {#each Object.entries(p.inventory) as [name, qty]}
                    <div class="flex items-center justify-between p-4 bg-surface-low border border-white/5 hover:border-error/20 transition-all group">
                        <div class="flex items-center gap-4">
                            <span class="font-bold uppercase tracking-tight text-sm">{name}</span>
                            <span class="text-xs font-bold text-on-surface-variant">x{qty}</span>
                        </div>
                        <button class="btn-secondary border-error/50 text-error hover:bg-error/10 h-8 px-4 text-xs uppercase" on:click={() => sell(name)}>Sell ({Math.floor((itemsForSale[name] || 10) / 2)}c)</button>
                    </div>
                {:else}
                    <div class="p-8 text-center border border-dashed border-white/5 opacity-30 uppercase text-xs font-bold tracking-widest">
                        Nothing to sell
                    </div>
                {/each}
            </div>
        </div>
    </div>
</div>
