"use strict";
import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';
export default defineConfig({
    test: {
        include: ['**/*.e2e-spec.ts'],
        globals: true,
        root: './',
    },
    plugins: [swc.vite()],
});
//# sourceMappingURL=vitest.config.e2e.mjs.map