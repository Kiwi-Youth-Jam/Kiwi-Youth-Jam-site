<script lang="ts">
    import Grid from '$lib/components/Grid.svelte';
    import GridCard from '$lib/components/GridCard.svelte';
    import Header from '$lib/components/Header.svelte';

    import type { PageData } from './$types';
    let { data }: { data: PageData } = $props();
</script>

<Header text="Gallery" />

<section id="gallery" class="py-8 flex flex-col items-center text-(--color-text-secondary) dark:text-(--color-text-secondary-dark)">
	<Grid grid='grid-cols-2 min-[1000px]:grid-cols-3 min-[1920px]:grid-cols-5'>
		{#each data.photos as photo}
			<GridCard as='a' href={`/image?img=${photo.href}`} padding='py-1 px-2' image={photo.small} />
		{/each}
	</Grid>
</section>