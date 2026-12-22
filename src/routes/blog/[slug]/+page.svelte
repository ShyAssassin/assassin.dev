<script lang="ts">
    import mermaid from "mermaid";
    import { onMount } from "svelte";
    import "katex/dist/katex.min.css";
    import type { PageData } from "./$types";

    mermaid.initialize({ startOnLoad: false });
    let { data }: { data: PageData } = $props();

    async function renderMermaid() {
        const elements = document.querySelectorAll("pre.language-mermaid code");
        for (const element of elements as NodeListOf<HTMLElement>) {
            const graph = element.textContent;
            const preElement = element.closest("pre");
            const id = `mermaid-${crypto.randomUUID()}`;

            if (!preElement) continue; // Something went wrong
            const originalChildren = new Set(document.body.children);
            if ((element.parentElement || element.innerHTML) && graph?.trim()) {
                try {
                    const render = await mermaid.render(id, graph);
                    preElement.innerHTML = render.svg; // Place the svg
                } catch (err) {
                    console.error("Mermaid render error:", err);
                    // Mermaid leaves stray SVGs in the body on errors
                    // So we just move them into place where they belong
                    for (const node of Array.from(document.body.children)) {
                        if (!originalChildren.has(node)) {
                            preElement.innerHTML = "";
                            preElement.appendChild(node);
                        }
                    }
                }
            }
        }
    }

    onMount(renderMermaid);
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
