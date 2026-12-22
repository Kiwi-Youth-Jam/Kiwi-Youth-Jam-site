<script>
    let { children, text } = $props();
    let isOpen = $state(false);
</script>

<button onclick={() => isOpen = !isOpen} class="hover:text-(--color-text-hovered) text-left select-none hover:dark:text-(--color-text-hovered-dark) transition">{text}</button>

<div class:open={isOpen} class='content text-left flex-col px-3 gap-1 min-w-max'>
    {@render children?.()}
</div>

<style>
    .content {
        display: none;
        z-index: -1;
    }

    .content.open {
        display: flex;
    }

    .content * {
        max-width: 180px;
    }
</style>