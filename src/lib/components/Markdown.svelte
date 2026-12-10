<script>
    import remarkParse from 'remark-parse';
    import remarkRehype from 'remark-rehype';
    import rehypeRaw from 'rehype-raw';
    import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
    import rehypeStringify from 'rehype-stringify';
    import { unified } from 'unified';

    const rehypeSchema = {
        ...defaultSchema,
        attributes: {
            ...defaultSchema.attributes,
            '*': [
                ...(defaultSchema.attributes?.['*'] || []),
                'className',
                'style'
            ]
        }
    };

    const { md, class: className = "" } = $props();
    let html = $derived(unified().use(remarkParse).use(remarkRehype, { allowDangerousHtml: true }).use(rehypeRaw).use(rehypeSanitize, rehypeSchema).use(rehypeStringify).process(md).then(result => String(result)));
</script>

<section class="{className} flex flex-col doc-content">
    {#await html}
        <span>Loading...</span>
    {:then content}
        {@html content}
    {:catch error}
        <span>Failed to render Markdown: {error.message}</span>
    {/await}
</section>

<style>
    .doc-content :global(h1), .doc-content :global(h2), .doc-content :global(h3), .doc-content :global(h4), .doc-content :global(h5), .doc-content :global(h6) {
        font-size: revert;
        font-weight: revert;
        margin: revert;
        overflow-wrap: anywhere;
        word-break: normal;
        box-sizing: border-box;
    }

    .doc-content :global(*) {
        max-width: 100%;
        box-sizing: border-box;
    }

    .doc-content :global(pre) {
        max-width: 100%;
        overflow-x: auto;
        white-space: pre;
    }

    .doc-content :global(ul) {
        list-style-type: disc;
        padding-left: 1.5rem;
    }

    .doc-content :global(p) {
        margin: revert;
    }

    .doc-content :global(a) {
        color: #3b82f6;
        text-decoration: underline;
        text-decoration-color: #93c5fd;
        text-underline-offset: 3px;
        font-weight: 500;
        transition: color 0.2s ease, text-decoration-color 0.2s ease;
    }

    .doc-content :global(a:hover) {
        color: #1d4ed8;
        text-decoration-color: #1d4ed8;
    }

    .doc-content :global(a:focus-visible) {
        outline: 2px solid #3b82f6;
        outline-offset: 3px;
        border-radius: 2px;
    }
</style>