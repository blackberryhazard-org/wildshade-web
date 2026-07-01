<script lang="ts">
    import './app.css';
    import StatusBar from './lib/components/StatusBar.svelte';
    import Navigation from './lib/components/Navigation.svelte';
    import ExploreView from './lib/components/ExploreView.svelte';
    import CombatView from './lib/components/CombatView.svelte';
    import MiningView from './lib/components/MiningView.svelte';
    import InventoryView from './lib/components/InventoryView.svelte';
    import ShopView from './lib/components/ShopView.svelte';
    import QuestView from './lib/components/QuestView.svelte';
    import SettingsView from './lib/components/SettingsView.svelte';
    import { gameLogs } from './lib/gameStore';
    import Icon from '@iconify/svelte';

    let currentView = 'explore';
    let activeEncounter: { type: string, data: any } | null = null;

    function handleEncounter(type: string, data: any) {
        activeEncounter = { type, data };
    }

    function endEncounter() {
        activeEncounter = null;
    }
</script>

<div class="flex flex-col md:flex-row h-screen overflow-hidden bg-background text-on-background selection:bg-primary selection:text-on-primary">
    <Navigation bind:currentView />

    <main class="flex-grow flex flex-col relative overflow-hidden">
        <StatusBar />

        <div class="flex-grow overflow-hidden relative">
            {#if activeEncounter}
                {#if activeEncounter.type === 'enemy'}
                    <CombatView enemy={activeEncounter.data} onEnd={endEncounter} />
                {/if}
            {:else}
                <div class="h-full">
                    {#if currentView === 'explore'}
                        <ExploreView onEncounter={handleEncounter} />
                    {:else if currentView === 'work'}
                        <MiningView />
                    {:else if currentView === 'inventory'}
                        <InventoryView />
                    {:else if currentView === 'shop'}
                        <ShopView />
                    {:else if currentView === 'quest'}
                        <QuestView />
                    {:else if currentView === 'settings'}
                        <SettingsView />
                    {/if}
                </div>
            {/if}
        </div>

        <!-- Terminal Logs -->
        <div class="h-12 md:h-16 bg-surface-lowest border-t border-white/5 flex items-center px-6 gap-4 shrink-0 overflow-hidden group hover:h-48 transition-all duration-300 cursor-help">
            <Icon icon="mdi:console" class="text-primary/50 group-hover:text-primary transition-colors shrink-0" />
            <div class="flex flex-col overflow-hidden w-full">
                {#if $gameLogs.length > 0}
                    <div class="text-[10px] md:text-xs font-mono text-on-surface-variant group-hover:hidden truncate">
                        <span class="text-primary/40 mr-2">[{new Date().toLocaleTimeString()}]</span> {$gameLogs[0]}
                    </div>
                    <div class="hidden group-hover:flex flex-col-reverse gap-1 py-4 overflow-y-auto max-h-36 font-mono text-[10px] md:text-xs">
                        {#each $gameLogs.slice(0, 10) as log}
                            <div class="text-on-surface-variant">
                                <span class="text-primary/30 mr-2">>></span> {log}
                            </div>
                        {/each}
                    </div>
                {:else}
                    <div class="text-[10px] md:text-xs font-mono text-on-surface-variant/30 uppercase tracking-widest">System Ready. Awaiting user input...</div>
                {/if}
            </div>
        </div>
    </main>
</div>

<style>
    :global(body) {
        overflow: hidden;
    }
</style>
