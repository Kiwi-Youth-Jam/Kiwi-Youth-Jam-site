<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import { onMount, tick } from 'svelte';

	import CaruoselImage from '$lib/components/CaruoselImage.svelte';

	import Grid from '$lib/components/Grid.svelte';
	import GridCard from '$lib/components/GridCard.svelte';

	import { CDN_URL, LISTMONK_SIGNUP_URL } from '$app/env/public';

	function shuffle(array: string[]) {
		let i = array.length, j, temp;

		while (--i > 0) {
			j = Math.floor(Math.random() * (i + 1));

			temp = array[j];
			array[j] = array[i];
			array[i] = temp;
		}

		return array;
	}

	// ??, thx B Dog
	const iconPositions = [
		{ y: 'top-1/4', x: 'left-1/8' },
		{ y: 'top-1/8', x: 'left-1/4' },
		{ y: 'top-3/4', x: 'left-1/8' },
		{ y: 'top-7/8', x: 'left-1/4' },
		{ y: 'top-1/4', x: 'right-1/8' },
		{ y: 'top-1/8', x: 'right-1/4' },
		{ y: 'top-3/4', x: 'right-1/8' },
		{ y: 'top-7/8', x: 'right-1/4' }
	];

	let team: {name: string, image: string, description: string, short_description: string}[] = $state([]);
	let carousel_images: string[] = $state([]);

	let row: HTMLUListElement;
	let animationFrame: any;
	let lastFrame = 0;

	const carousel_speed = 42;

	function animate(timestamp: number) {
		if (row) {
			if (lastFrame) {
				// Animate
				const width = row.scrollWidth / 2;
				const delta = Math.min(timestamp - lastFrame, 50);

				// This is a really bad way to do this
				row.scrollLeft += carousel_speed * delta / 1000;

				if (row.scrollLeft >= width)
					row.scrollLeft = 0;
			}

			lastFrame = timestamp;
		}

		animationFrame = requestAnimationFrame(animate);
	}

	onMount(() => {
		async function init() {
			// Fetch carousel images from the carousel folder
			const query_dir = await fetch(`${CDN_URL}/carousel?ls`);
			const query_json = await query_dir.json();

			const sponsor_gap = Math.round(window.screen.width/320);

			// Add valid links to images array
			for (let image of query_json.files) {
				if (image.ext !== 'jpg')
					continue;

				carousel_images.push(`${CDN_URL}/carousel/${image.href}`);
			}

			// Shuffle array
			carousel_images = shuffle(carousel_images);

			// Fetch sponsors for the carousel from the sponsors folder
			const sponsors_dir = await fetch(`${CDN_URL}/carousel/sponsors?ls`);
			const sponsors_json = await sponsors_dir.json();
			const sponsors = sponsors_json.files;

			// Calculate where to place a random image from said sponsors folder.
			for (let j = 0; j <= sponsor_gap; j++)
				carousel_images.splice(j*sponsor_gap, 0, `${CDN_URL}/carousel/sponsors/${sponsors[Math.round(Math.random() * (sponsors.length - 1))].href}`);

			// Fetch the team
			const team_req = await fetch(`${CDN_URL}/pages/team.json`);
			team = await team_req.json();

			await tick();

			// Start animation
			row.scrollLeft = row.scrollWidth / 4;
			animationFrame = requestAnimationFrame(animate);
		}

		init();
		return () => cancelAnimationFrame(animationFrame);
	});
</script>

<style>
	.carousel {
		width: 100%;
	}

	.carousel-row::-webkit-scrollbar {
		display: none;
	}

	.carousel [class*="mask-image"] {
		-webkit-mask: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
	}

	@media (prefers-reduced-motion: reduce) {
		.carousel-row {
			scroll-behavior: auto;
		}
	}
</style>

<section class="relative flex justify-center h-[60vh] md:mb-20">
	<div class="p-3 flex flex-col justify-center items-center absolute top-[10svh] md:top-[20svh] text-center z-10 text-(--color-text-secondary) dark:text-(--color-text-secondary-dark)">
		<h1 class="text-8xl m-0 md:text-9xl font-logo">KIWI YOUTH JAM</h1>
		<h1 class="text-2xl font-display mb-5 max-w-2xl font-light">Proudly building and supporting the next generation of New Zealand game developers.</h1>

		<h2 class="text-2xl font-bold mb-1.5">Kiwi Youth Jam 27: Date TBD</h2>
		<button onclick={() => {window.location.href=LISTMONK_SIGNUP_URL}} class="text-3xl bg-primary dark:bg-(--color-primary-dark) shadow-xl rounded-xl font-display md:text-4xl transition p-3 hover:cursor-pointer hover:bg-(--color-hovered) text-(--color-text-primary) hover:dark:bg-(--color-hovered-dark) hover:text-(--color-text-hovered) hover:dark:text-(--color-text-hovered-dark)">Sign up for updaes</button>
	</div>

	{#each iconPositions as pos}
		<img src={favicon} alt="Kiwi Youth Jam Icon" height="100" width="100" class="hidden md:block absolute {pos.y} {pos.x}" />
	{/each}
</section>

<section class="carousel overflow-hidden w-full flex flex-col justify-center [--tile-w:clamp(220px,28vw,300px)] max-sm:[--tile-w:clamp(180px,60vw,240px)]">
	<div class="[mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
		<ul bind:this={row} aria-label="Scrolling carousel" class="carousel-row list-none flex gap-2 overflow-x-auto py-[34px] px-[clamp(16px,5vw,48px)] m-0 [scrollbar-width:none] focus-visible:outline-none">
			{#each [...carousel_images, ...carousel_images] as image}
				<CaruoselImage image={image} />
			{/each}
		</ul>
	</div>
</section>

<section id="about" class="flex justify-center bg-(--color-primary) dark:bg-(--color-primary-dark) text-xl">
	<div class="text-(--color-text-primary) dark:text-(--color-text-primary-dark) p-10 max-w-7xl">
	    <h2 class="text-5xl font-display text-center">What is Kiwi Youth Jam?</h2>
		<br>

        <p class="font-bold mb-8 text-center">
            Kiwi Youth Jam is an organisation, founded in Wellington, New Zealand that runs events to help young
            people across New Zealand get learn or hone their game development skills. The name, Kiwi Youth Jam, refers to the primary kind of event we run, that being a game jam.
			A game jam is an event where people compete in teams or solo
        </p>
    </div>
</section>

<section id="meet-the-team" class="py-8 flex flex-col items-center text-(--color-text-secondary) dark:text-(--color-text-secondary-dark)">
	<h2 class="text-5xl font-bold mb-5">Meet the team</h2>

	<Grid>
		{#each team as team_member}
			<GridCard name={team_member.name} image={team_member.image} description={team_member.short_description} />
		{/each}
	</Grid>
</section>