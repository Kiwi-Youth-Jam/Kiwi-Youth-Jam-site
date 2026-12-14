import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    const team_req = await fetch(`${CDN_URL}/pages/team.json`);

    return { team: await team_req.json() };
};