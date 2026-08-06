import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {resolve} from 'path'
import dts from 'vite-plugin-dts'

// https://vitejs.dev/config/
export default defineConfig({
    test: {
        globals: true,
        setupFiles: 'src/setupTests.ts',
        includeSource: ['src/**/*.spec.ts', 'src/**/*.test.ts'],
    },
    plugins: [vue(), !process.env.HISTOIRE && dts({outDir: 'dist', insertTypesEntry: true})],
    build: {
        minify: true,
        reportCompressedSize: true,
        rollupOptions: {
            // Shared runtime deps stay external (peerDependencies) so the
            // consumer bundles a single copy; subpath regexes cover
            // dayjs/plugin/* and @heroicons/vue/24/* style imports.
            external: [
                'vue',
                'dayjs',
                /^dayjs\//,
                '@headlessui/vue',
                /^@heroicons\/vue\//,
                'plotly.js-dist-min',
            ],
        },
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            formats: ['es'],
            name: 'TpComponentsVue3',
            fileName: 'tp-components-vue3',
            cssFileName: 'style',
        },
    },
})
