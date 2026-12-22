<script>
    let { text, href, onclick=(()=>{}) } = $props();
</script>

<a href={href} onclick={onclick} class="hover:text-(--color-text-hovered) select-none hover:dark:text-(--color-text-hovered-dark) transition">{text}</a>