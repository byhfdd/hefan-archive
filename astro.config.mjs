// @ts-check
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

if (existsSync('.env')) loadEnvFile();

const site = process.env.PAGES_SITE || 'https://example.invalid';
const base = process.env.PAGES_BASE || '/';
const githubProfile = process.env.GITHUB_PROFILE_URL;

export default defineConfig({
	site,
	base,
	output: 'static',
	trailingSlash: 'always',
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: '盒饭档案馆',
			description: '记录学习笔记、个人随笔和项目实践。',
			locales: { root: { label: '简体中文', lang: 'zh-CN' } },
			logo: { src: './src/assets/notebook.svg' },
			customCss: ['./src/styles/reading.css'],
			routeMiddleware: './src/navigation.ts',
			components: {
				Header: './src/components/ReadingHeader.astro',
				TableOfContents: './src/components/ReadingTableOfContents.astro',
			},
			social: githubProfile ? [{ icon: 'github', label: 'GitHub', href: githubProfile }] : [],
		}),
	],
});
