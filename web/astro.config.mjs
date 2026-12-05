// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { SITE, BASE, REPO_URL } from './site.config.mjs';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [[rehypeKatex, { strict: 'ignore', output: 'html' }]],
  },
  integrations: [
    starlight({
      title: 'Ôn tập Lý thuyết thống kê',
      description: 'Lộ trình ôn thi học phần Lý thuyết thống kê (858006 – ĐH Sài Gòn): dạng bài, chỉ số SPSS, bài thực hành và đề thi.',
      defaultLocale: 'root',
      locales: { root: { label: 'Tiếng Việt', lang: 'vi' } },
      social: [{ icon: 'github', label: 'GitHub', href: REPO_URL }],
      customCss: [
        '@fontsource/be-vietnam-pro/400.css',
        '@fontsource/be-vietnam-pro/400-italic.css',
        '@fontsource/be-vietnam-pro/500.css',
        '@fontsource/be-vietnam-pro/600.css',
        '@fontsource/be-vietnam-pro/700.css',
        'katex/dist/katex.min.css',
        './src/styles/custom.css',
      ],
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Bắt đầu',
          items: [
            { label: 'Lộ trình học', link: '/lo-trinh/' },
            { label: 'Bản đồ ôn thi', link: '/ban-do/' },
          ],
        },
        { label: 'Tổng quan', items: [{ autogenerate: { directory: 'tong-quan' } }] },
        { label: 'Dạng bài', items: [{ autogenerate: { directory: 'dang-bai' } }] },
        { label: 'Chỉ số SPSS', collapsed: true, items: [{ autogenerate: { directory: 'chi-so' } }] },
        { label: 'Bài thực hành', collapsed: true, items: [{ autogenerate: { directory: 'thuc-hanh' } }] },
        { label: 'Đề thi', items: [{ autogenerate: { directory: 'de-thi' } }] },
        { label: 'Bộ dữ liệu', link: '/du-lieu/' },
      ],
    }),
  ],
});
