import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    const md_req = await fetch(`${CDN_URL}/pages/privacy_policy.md`);

    return { md: await md_req.text() };
};