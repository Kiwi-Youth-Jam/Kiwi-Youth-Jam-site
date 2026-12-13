<script lang="ts">
    import { onMount } from 'svelte';
    import Grid from '$lib/components/Grid.svelte';
    import GridCard from '$lib/components/GridCard.svelte';
    import Header from '$lib/components/Header.svelte';

    import { CDN_URL } from '$app/env/public';

    let photos: { small: string, href: string }[] = $state([]);

    onMount(async () => {
        const query_dir = await fetch(`${CDN_URL}/gallery/small?ls`);
        const query_json = await query_dir.json();

        photos = query_json.files.toSorted((a: any, b: any) => Number(b.href.split('-')[0]) - Number(a.href.split('-')[0])).filter((image: any) => image.ext === 'jpg').map((image: any) => ({ small: `${CDN_URL}/gallery/small/${image.href}`, href: image.href }));
	});
</script>

<Header text="Gallery" />

<section id="gallery" class="py-8 flex flex-col items-center text-(--color-text-secondary) dark:text-(--color-text-secondary-dark)">
	<Grid grid='grid-cols-2 min-[1000px]:grid-cols-3 min-[1920px]:grid-cols-5'>
		{#each photos as photo}
			<GridCard as='a' href={`/image?img=${photo.href}`} padding='py-1 px-2' image={photo.small} />
		{/each}
	</Grid>
</section>