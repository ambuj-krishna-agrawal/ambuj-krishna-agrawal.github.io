const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const buildDir = path.join(root, "build");
const seo = JSON.parse(fs.readFileSync(path.join(root, "src/content/seo.json"), "utf8"));
const site = "https://ambuj-krishna-agrawal.github.io";

const routes = [
	{ dir: "about", page: "about", path: "/about" },
	{ dir: "articles", page: "research", path: "/articles" },
	{ dir: "mlprojects", page: "ai-products", path: "/mlprojects" },
	{ dir: "projects", page: "projects", path: "/projects" },
	{ dir: "contact", page: "contact", path: "/contact" },
];

const escapeHtml = (value) =>
	String(value)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const replaceTag = (html, pattern, replacement) => {
	if (!pattern.test(html)) {
		throw new Error(`Could not update built HTML for ${pattern}`);
	}
	return html.replace(pattern, replacement);
};

const noscriptFor = (meta) => `<noscript>
			<h1>${escapeHtml(meta.title)}</h1>
			<p>${escapeHtml(meta.description)}</p>
			<p>
				<a href="/">Home</a> ·
				<a href="/articles">Research</a> ·
				<a href="/mlprojects">AI Products</a> ·
				<a href="/projects">Engineering</a> ·
				<a href="/about">About</a> ·
				<a href="/contact">Contact</a> ·
				<a href="/Resume.pdf">Résumé</a>
			</p>
			<p>
				<a href="https://scholar.google.com/citations?user=o2Ozcu4AAAAJ&amp;hl=en">Google Scholar</a> ·
				<a href="https://github.com/ambuj-krishna-agrawal">GitHub</a> ·
				<a href="https://www.linkedin.com/in/ambuj-krishna-agrawal">LinkedIn</a>
			</p>
		</noscript>`;

const indexHtml = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

routes.forEach((route) => {
	const meta = seo[route.page];
	const url = `${site}${route.path}`;
	let html = indexHtml;
	html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
	html = replaceTag(
		html,
		/<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
		`<meta name="description" content="${escapeHtml(meta.description)}"/>`
	);
	html = replaceTag(
		html,
		/<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
		`<meta name="keywords" content="${escapeHtml((meta.keywords || []).join(", "))}"/>`
	);
	html = replaceTag(
		html,
		/<link rel="canonical" href="[^"]*"\s*\/>/,
		`<link rel="canonical" href="${url}"/>`
	);
	html = replaceTag(
		html,
		/<meta property="og:title" content="[^"]*"\s*\/>/,
		`<meta property="og:title" content="${escapeHtml(meta.title)}"/>`
	);
	html = replaceTag(
		html,
		/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
		`<meta property="og:description" content="${escapeHtml(meta.description)}"/>`
	);
	html = replaceTag(
		html,
		/<meta property="og:url" content="[^"]*"\s*\/>/,
		`<meta property="og:url" content="${url}"/>`
	);
	html = replaceTag(
		html,
		/<meta name="twitter:title" content="[^"]*"\s*\/>/,
		`<meta name="twitter:title" content="${escapeHtml(meta.title)}"/>`
	);
	html = replaceTag(
		html,
		/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
		`<meta name="twitter:description" content="${escapeHtml(meta.description)}"/>`
	);
	html = replaceTag(html, /<noscript>[\s\S]*?<\/noscript>/, noscriptFor(meta));

	const dir = path.join(buildDir, route.dir);
	fs.mkdirSync(dir, { recursive: true });
	fs.writeFileSync(path.join(dir, "index.html"), html);
});

console.log(`Wrote crawlable HTML for ${routes.length} routes.`);
