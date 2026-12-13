<script>
    const { href='', name='', image, description='', padding='py-1.5 pb-1 px-2', class: className = 'rounded-4xl shadow-xl gap-1', as = "div" } = $props();
</script>

<svelte:element this={as} {...(as === 'a' ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})} class="max-w-[300px] flex items-center text-center justify-end flex-col bg-(--color-primary) dark:bg-(--color-primary-dark) {className} {padding} text-(--color-text-primary) dark:text-(--color-text-primary-dark)">
    <span class="text-3xl font-[1000] max-w-[280px]">{name}</span>
    <img class="rounded-3xl" src="{image}" alt="Image of {name}" width="280px"/>
    <span class="text-1xl">{description}</span>
</svelte:element>