<script lang="ts">
    import "katex/dist/katex.min.css";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
</script>

<svelte:head>
    <title>{data.post.title}</title>
    <meta property="og:type" content="article" />
    <meta property="og:title" content={data.post.title} />
    <meta property="og:description" content={data.post.description} />
    <meta property="og:image" content={data.post.bannerImage || "/favicon.svg"} />
    <meta property="og:url" content={`https://assassin.dev/blog/${data.post.slug}`} />
</svelte:head>

<article>
    <data.content />
</article>
