<script lang="ts">
    import { player, gameActions } from '../gameStore';
    import Icon from '@iconify/svelte';

    $: inventory = $player.inventory;
    $: items = Object.entries(inventory);

    function handleAction(item: string) {
        if (item.includes("Apple") || item.includes("Chicken") || item.includes("Meat") || item.includes("Bread") || item.includes("Water")) {
            gameActions.consume(item);
        } else {
            gameActions.addLog(`You can't use ${item} right now.`);
        }
    }
</script>

<div class="p-8 max-w-4xl mx-auto h-full overflow-y-auto">
    <div class="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
        <div>
            <h2 class="text-3xl font-bold uppercase tracking-tighter">Your Inventory</h2>
            <p class="text-on-surface-variant text-sm">Manage your gathered items and supplies.</p>
        </div>
        <div class="text-xs font-bold text-on-surface-variant uppercase tracking-widest">{items.length} Unique Items</div>
    </div>

    {#if items.length === 0}
        <div class="flex flex-col items-center justify-center py-20 opacity-20">
            <Icon icon="mdi:bag-personal-off" width="64" />
            <p class="mt-4 font-bold uppercase tracking-widest">Inventory is empty</p>
        </div>
    {:else}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            {#each items as [name, qty]}
                <div class="card flex items-center justify-between p-4 group">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary/20 transition-all">
                            <Icon icon={name.includes('Stone') ? 'mdi:diamond-stone' : (name.includes('Pickaxe') ? 'mdi:pickaxe' : 'mdi:package-variant')} width="24" class="text-on-surface-variant group-hover:text-primary" />
                        </div>
                        <div>
                            <div class="font-bold text-on-surface uppercase tracking-tight">{name}</div>
                            <div class="text-xs text-on-surface-variant font-bold">Quantity: {qty}</div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                         <button class="btn-ghost border border-white/10 text-xs uppercase font-bold px-3 py-1 hover:border-primary/50" on:click={() => handleAction(name)}>
                            Use
                         </button>
                    </div>
                </div>
            {/each}
        </div>
    {/if}
</div>
