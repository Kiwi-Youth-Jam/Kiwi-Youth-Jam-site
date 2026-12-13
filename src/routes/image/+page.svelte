<script lang="ts">
    import Header from '$lib/components/Header.svelte';
	import { page } from '$app/state';

    import { CDN_URL } from '$app/env/public';

	let image = $derived(page.url.searchParams.get('img'));
</script>

<Header text={image} />

<section class="shadow-xl rounded-4xl bg-(--color-primary) bg-(--color-primary-dark) mx-[10vw] min-[768px]:mx-[20vw] min-[1100px]:mx-[25vw] p-4">
    <img class="rounded-3xl" src={`${CDN_URL}/gallery/big/${image}`} alt='From CDN' />
</section>