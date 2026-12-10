<script lang="ts">
    import { onMount } from 'svelte';
    import Header from '$lib/components/Header.svelte';
    import Markdown from '$lib/components/Markdown.svelte';

    let md = $state('');

    onMount(async () => {
        const md_req = await fetch('/api/get_esp?tab=1');
        md = await md_req.text();
    });
</script>

<Header text="Kiwi Youth Jam Code of Conduct" />
<Markdown class="text-(--color-text-secondary) dark:text-(--color-text-secondary-dark) mb-2 shadow-xl rounded-4xl bg-(--color-primary) bg-(--color-primary-dark) mx-[10vw] min-[768px]:mx-[20vw] min-[1100px]:mx-[25vw] px-4 pt-0.5 pb-3" md={md} />