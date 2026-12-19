<script lang="ts">
    import type { PageData } from './$types';

    import FAQEntry from "$lib/components/FAQEntry.svelte";
    import Header from "$lib/components/Header.svelte";

    let { data }: { data: PageData } = $props();
</script>

<Header text="FAQ" />

<section id="faq" class="grid grid-cols-1 md:grid-cols-2 gap-2 text-(--color-text-secondary) dark:text-(--color-text-secondary-dark) mx-[10vw] min-[768px]:mx-[20vw] min-[1100px]:mx-[25vw] items-start">
    {#each data.faq as entry}
        <FAQEntry title={entry.title} content={entry.content} />
    {/each}
</section>