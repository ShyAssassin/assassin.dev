import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { diagram } from "@mdsvex/plugin-diagram";
import { anchors } from "@mdsvex/plugin-anchors";
import { code_blocks } from "@mdsvex/plugin-code-blocks";

export default defineConfig({
    plugins: [
        mdsvex({
            heading_ids: true,
            math: { renderer: "katex" },
            extensions: [".svx", ".md", ".mdx"],
            plugins: [anchors(), diagram(), code_blocks()],
        }),
        sveltekit({
            compilerOptions: {
                // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
                runes: ({ filename }) =>
                    filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
            },
            // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
            // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
            // See https://svelte.dev/docs/kit/adapters for more information about adapters.
            adapter: adapter(),
        }),
    ],
});
