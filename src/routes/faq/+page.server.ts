import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
	const faq_req = await fetch(`${CDN_URL}/pages/faq.json`);

    return { faq: await faq_req.json() as Array<{ title: string; content: string }> };
};