import { parse } from 'node:path';
import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const loader = docsLoader();

export const collections = {
	docs: defineCollection({
		loader: {
			...loader,
			load(context) {
				return loader.load({
					...context,
					parseData(entry) {
						if (entry.data.title !== undefined || !entry.filePath) {
							return context.parseData(entry);
						}

						return context.parseData({
							...entry,
							data: { ...entry.data, title: parse(entry.filePath).name },
						});
					},
				});
			},
		},
		schema: docsSchema(),
	}),
};
