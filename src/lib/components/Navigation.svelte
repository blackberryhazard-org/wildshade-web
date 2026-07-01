<script lang="ts">
    import Icon from '@iconify/svelte';
    export let currentView: string;

    const navItems = [
        { id: 'explore', label: 'Explore', icon: 'mdi:map-marker' },
        { id: 'work', label: 'Work', icon: 'mdi:pickaxe' },
        { id: 'inventory', label: 'Inventory', icon: 'mdi:bag-personal' },
        { id: 'shop', label: 'Shop', icon: 'mdi:store' },
        { id: 'quest', label: 'Quests', icon: 'mdi:scroll-text' },
        { id: 'settings', label: 'Settings', icon: 'mdi:cog' },
    ];
</script>

<nav class="flex md:flex-col bg-surface-container border-r border-white/5 w-full md:w-64 h-auto md:h-screen">
    <div class="hidden md:block p-6 mb-4">
        <h1 class="text-2xl font-bold text-primary tracking-tighter uppercase italic">Wildshade</h1>
        <div class="text-[10px] text-on-surface-variant uppercase font-bold mt-1 tracking-widest">Web Edition</div>
    </div>

    <div class="flex md:flex-col overflow-x-auto md:overflow-y-auto w-full">
        {#each navItems as item}
            <button
                class="flex items-center gap-3 px-6 py-4 transition-all border-b md:border-b-0 md:border-r-2 {currentView === item.id ? 'bg-primary/5 text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-white/5'}"
                on:click={() => currentView = item.id}
            >
                <Icon icon={item.icon} width="20" />
                <span class="font-bold uppercase text-sm tracking-wide">{item.label}</span>
            </button>
        {/each}
    </div>
</nav>
