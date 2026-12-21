import { useEffect } from "react";

import { PROFILE, seoFor } from "../../lib/content";

export const SITE_URL = "https://ambuj-krishna-agrawal.github.io";

const setMeta = (selector, attrs) => {
	let el = document.head.querySelector(selector);
	if (!el) {
		el = document.createElement(selector.startsWith("link") ? "link" : "meta");
		document.head.appendChild(el);
	}
	Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
};

const Seo = ({ page, path = "/", jsonLd }) => {
	const s = seoFor(page);
	const url = `${SITE_URL}${path === "/" ? "/" : path}`;
	const title = s.title || PROFILE.siteTitle;

	useEffect(() => {
		document.title = title;
		setMeta('meta[name="description"]', { name: "description", content: s.description });
		setMeta('meta[name="keywords"]', {
			name: "keywords",
			content: (s.keywords || []).join(", "),
		});
		setMeta('meta[name="robots"]', {
			name: "robots",
			content: s.robots || "index, follow",
		});
		setMeta('link[rel="canonical"]', { rel: "canonical", href: url });
		setMeta('meta[property="og:title"]', { property: "og:title", content: title });
		setMeta('meta[property="og:description"]', {
			property: "og:description",
			content: s.description,
		});
		setMeta('meta[property="og:url"]', { property: "og:url", content: url });
		setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
		setMeta('meta[name="twitter:description"]', {
			name: "twitter:description",
			content: s.description,
		});

		const existing = document.getElementById("page-jsonld");
		if (existing) existing.remove();
		if (jsonLd) {
			const script = document.createElement("script");
			script.type = "application/ld+json";
			script.id = "page-jsonld";
			script.textContent = JSON.stringify(jsonLd);
			document.head.appendChild(script);
		}

		return () => {
			const node = document.getElementById("page-jsonld");
			if (node) node.remove();
		};
		// jsonLd is recreated by the page on each render; compare by value.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [title, s.description, s.keywords, s.robots, url, JSON.stringify(jsonLd || null)]);

	return null;
};

export default Seo;
