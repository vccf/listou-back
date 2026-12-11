"use strict";
import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';
export default defineConfig({
    test: {
        globals: true,
        root: './',
        include: ['src/**/*.spec.ts'],
        exclude: ['node_modules', 'dist'],
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    },
    plugins: [swc.vite()],
});
//# sourceMappingURL=vitest.config.mjs.map