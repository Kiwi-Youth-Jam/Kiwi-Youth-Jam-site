import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    const sponsors_req = await fetch(`${CDN_URL}/pages/sponsors.json`);

    return { sponsors: await sponsors_req.json() };
};