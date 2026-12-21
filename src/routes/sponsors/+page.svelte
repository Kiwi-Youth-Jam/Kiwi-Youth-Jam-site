<script lang="ts">
    import Grid from '$lib/components/Grid.svelte';
    import GridCard from '$lib/components/GridCard.svelte';
    import Header from '$lib/components/Header.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Header text="Our sponsors" />

<section id="sponsors" class="py-8 flex flex-col items-center text-(--color-text-secondary) dark:text-(--color-text-secondary-dark)">
	<Grid>
		{#each data.sponsors as sponsor}
			<GridCard as='a' name={sponsor.name} description={sponsor.message} image={sponsor.image} padding='py-1 px-2' href={sponsor.href} />
		{/each}
	</Grid>
</section>