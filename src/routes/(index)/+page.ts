import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';
import { browser } from '$app/env';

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

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    // Fetch carousel images from the carousel folder
    let carousel_images = [];
    const sponsor_gap = browser ? Math.min(Math.round(window.screen.width/320), 3) : 6;

    const [query_dir, sponsors_dir, team_req, small_desc_req] = await Promise.all([fetch(`${CDN_URL}/carousel?ls`), fetch(`${CDN_URL}/carousel/sponsors?ls`), fetch(`${CDN_URL}/pages/team.json`), fetch(`${CDN_URL}/pages/small_desc.md`)]);
    const [query_json, sponsors_json, team_data, small_desc_data] = await Promise.all([query_dir.json(), sponsors_dir.json(), team_req.json(), small_desc_req.text()]);
    const sponsors = sponsors_json.files;
    const images = query_json.files.filter((image: any) => image.ext === 'jpg').map((image: any) => `${CDN_URL}/carousel/${image.href}`);

    carousel_images = shuffle(images);

    // Calculate where to place a random image from the sponsors folder.
    if (sponsors.length)
        for (let j = 0; j <= sponsor_gap; j++)
            carousel_images.splice(j*sponsor_gap, 0, `${CDN_URL}/carousel/sponsors/${sponsors[Math.round(Math.random() * (sponsors.length - 1))].href}`);

    return {
        team: team_data,
        small_desc: small_desc_data,
        carousel_images: carousel_images
    }
};