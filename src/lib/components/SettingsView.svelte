<script lang="ts">
    import { player, gameActions } from '../gameStore';
    import Icon from '@iconify/svelte';

    function saveToLocalStorage() {
        localStorage.setItem('wildshade_save', JSON.stringify($player));
        gameActions.addLog("Game saved to localStorage.");
    }

    function loadFromLocalStorage() {
        const saved = localStorage.getItem('wildshade_save');
        if (saved) {
            player.set(JSON.parse(saved));
            gameActions.addLog("Game loaded from localStorage.");
        } else {
            gameActions.addLog("No save found in localStorage.");
        }
    }

    function exportToJson() {
        const data = JSON.stringify($player, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'wildshade_save.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    function importFromJson(event: Event) {
        const input = event.target as HTMLInputElement;
        if (!input.files || input.files.length === 0) return;

        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target?.result as string);
                player.set(data);
                gameActions.addLog("Game imported from JSON file.");
            } catch (err) {
                gameActions.addLog("Failed to import JSON: Invalid format.");
            }
        };
        reader.readAsText(file);
    }
</script>

<div class="p-8 max-w-2xl mx-auto h-full flex flex-col justify-center">
    <div class="mb-12 text-center">
        <h2 class="text-4xl font-bold uppercase tracking-tighter mb-2">Systems Management</h2>
        <p class="text-on-surface-variant">Control your game data and persistence.</p>
    </div>

    <div class="grid grid-cols-1 gap-6">
        <div class="card p-8 flex flex-col gap-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2 border-b border-primary/20 pb-4">Cloud Synchronization (Local)</h3>
            <div class="grid grid-cols-2 gap-4">
                <button class="btn-primary flex items-center justify-center gap-2 h-14" on:click={saveToLocalStorage}>
                    <Icon icon="mdi:content-save" width="20" />
                    <span>Quick Save</span>
                </button>
                <button class="btn-secondary flex items-center justify-center gap-2 h-14" on:click={loadFromLocalStorage}>
                    <Icon icon="mdi:upload" width="20" />
                    <span>Quick Load</span>
                </button>
            </div>
        </div>

        <div class="card p-8 flex flex-col gap-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-2 border-b border-white/5 pb-4">Data Archival</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button class="btn-ghost border border-white/10 flex items-center justify-center gap-2 h-14" on:click={exportToJson}>
                    <Icon icon="mdi:download" width="20" />
                    <span>Export JSON</span>
                </button>
                <label class="btn-ghost border border-white/10 flex items-center justify-center gap-2 h-14 cursor-pointer">
                    <Icon icon="mdi:file-import" width="20" />
                    <span>Import JSON</span>
                    <input type="file" class="hidden" accept=".json" on:change={importFromJson} />
                </label>
            </div>
        </div>

        <button class="text-xs text-error/50 hover:text-error uppercase font-bold tracking-widest mt-8 transition-colors" on:click={() => location.reload()}>
            Termal Reset (Restart Game)
        </button>
    </div>
</div>
