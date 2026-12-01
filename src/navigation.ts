import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

type Sidebar = StarlightRouteData['sidebar'];

function findGroup(sidebar: Sidebar, label: string | undefined) {
	return sidebar.find((item) => item.type === 'group' && item.label === label);
}

function containsLink(sidebar: Sidebar, href: string): boolean {
	return sidebar.some((item) =>
		item.type === 'link' ? item.href === href : containsLink(item.entries, href),
	);
}

export const onRequest = defineRouteMiddleware(({ locals }) => {
	const route = locals.starlightRoute;
	if (!route.hasSidebar) return;

	// The file path identifies the topic even when a page sets a custom URL slug.
	const [sectionName, topicName] = route.entry.filePath.split('/').slice(3, -1);
	const section = findGroup(route.sidebar, sectionName);
	const topic = section && findGroup(section.entries, topicName);
	const current = topic ?? section;

	route.sidebar = current ? [{
		...current,
		entries: current.entries.map((item) =>
			item.type === 'group' ? { ...item, collapsed: true } : item,
		),
	}] : [];
	route.hasSidebar = route.sidebar.length > 0;

	for (const direction of ['prev', 'next'] as const) {
		const link = route.pagination[direction];
		const override = route.entry.data[direction];
		if (typeof override === 'object' && override.link) continue;
		if (link && !containsLink(route.sidebar, link.href)) route.pagination[direction] = undefined;
	}
});
