import type { PageServerLoad } from './$types';
import { CDN_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ params, locals, fetch }) => {
    const query_dir = await fetch(`${CDN_URL}/gallery/small?ls`);
    const query_json = await query_dir.json();

    return { 
        photos: query_json.files.toSorted((a: any, b: any) => Number(b.href.split('-')[0]) - Number(a.href.split('-')[0])).filter((image: any) => image.ext === 'jpg').map((image: any) => ({ small: `${CDN_URL}/gallery/small/${image.href}`, href: image.href }))
    }
};