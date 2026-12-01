<script>
    const { href='', name='', image, description='', padding='py-1.5 pb-1 px-2', class: className = 'rounded-4xl shadow-xl gap-1' } = $props();
</script>

<a href={href} target="_blank" rel="noopener noreferrer" class="flex items-center text-center flex-col bg-(--color-primary) dark:bg-(--color-primary-dark) {className} {padding} text-(--color-text-primary) dark:text-(--color-text-primary-dark)">
    <span class="text-3xl font-[1000] max-w-[280px]">{name}</span>
    <img class="rounded-4xl" src="{image}" alt="Image of {name}" width="300px"/>
    <span class="text-1xl">{description}</span>
</a>