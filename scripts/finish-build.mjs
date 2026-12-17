// Runs inside `astro build`, after the pages are written (added 2026-12-16, item 47). Three jobs:
//
//  1. Pictures. Every .jpg/.png shown on a page is saved again as WebP (smaller, same look) under /_pics/ with a name made
//     from its contents, so a browser can keep it for a year: a changed picture gets a new name. The originals stay where
//     they are, for share previews (og:image) and old links.
//  2. Width and height are filled in from the real file wherever a picture has none, so the page never jumps while it loads.
//  3. Sitemap dates. <lastmod> is the day a page's own words last changed, kept in src/data/page-dates.json. When you build on
//     your own computer and a page's words are different, its date becomes today and the file is updated: commit it with the
//     change. On Vercel nothing is written; a page whose date is out of step is left without one instead of a made-up one.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const DATES_FILE = "src/data/page-dates.json";
const PICS = "_pics";
const hash = (data, n = 10) => createHash("sha256").update(data).digest("hex").slice(0, n);

const walk = (dir) =>
	fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const full = path.join(dir, e.name);
		return e.isDirectory() ? walk(full) : [full];
	});

/** The words a visitor (or Google) reads on a page: its title, description and text, without the shared header, footer and code. */
export function pageWords(html) {
	const meta = [/<title>([^<]*)/, /<meta name="description" content="([^"]*)"/].map((re) => re.exec(html)?.[1] ?? "").join(" ");
	const body = html
		.replace(/<a href="#main"[\s\S]*?<\/a>/, " ") // the skip link, the same on every page
		.replace(/<(script|style|header|footer|head)[\s>][\s\S]*?<\/\1>/gi, " ")
		.replace(/<[^>]+>/g, " ");
	// Our own email address is on every help page. Changing it is not news about each of them.
	return `${meta} ${body}`.replace(/\S+@\S+/g, " ").replace(/\s+/g, " ").trim();
}

async function pictures(dist, log) {
	fs.mkdirSync(path.join(dist, PICS), { recursive: true });
	const done = new Map();
	const convert = async (url, maxWidth) => {
		const key = `${url}|${maxWidth ?? ""}`;
		if (!done.has(key)) {
			done.set(
				key,
				(async () => {
					const input = fs.readFileSync(path.join(dist, url));
					const { width, height } = await sharp(input).metadata();
					let img = sharp(input);
					if (maxWidth && width > maxWidth) img = img.resize({ width: maxWidth });
					const out = await img.webp({ quality: 84, smartSubsample: true, effort: 6 }).toBuffer();
					const name = `/${PICS}/${path.basename(url).replace(/\.\w+$/, "")}.${hash(out)}.webp`;
					fs.writeFileSync(path.join(dist, name), out);
					return { name, width, height, before: input.length, after: out.length };
				})()
			);
		}
		return done.get(key);
	};

	for (const file of walk(dist).filter((f) => f.endsWith(".html"))) {
		let html = fs.readFileSync(file, "utf8");
		const tags = [...new Set(html.match(/<(?:img|source)\s[^>]*>/g) ?? [])];
		for (const tag of tags) {
			const url = /\s(?:src|srcset)="(\/images\/[^"\s]+\.(?:jpe?g|png))"/.exec(tag)?.[1];
			if (!url) continue;
			const maxWidth = Number(/\sdata-max-width="(\d+)"/.exec(tag)?.[1]) || undefined;
			const pic = await convert(url, maxWidth);
			let next = tag.replace(url, pic.name).replace(/\sdata-max-width="\d+"/, "");
			if (tag.startsWith("<img") && !/\swidth="/.test(tag)) next = next.replace("<img", `<img width="${pic.width}" height="${pic.height}"`);
			html = html.replaceAll(tag, next);
		}
		fs.writeFileSync(file, html);
	}
	const all = await Promise.all(done.values());
	const kb = (k) => Math.round(all.reduce((sum, p) => sum + p[k], 0) / 1024);
	log(`${all.length} pictures saved as WebP: ${kb("before")} KB to ${kb("after")} KB`);
}

function sitemapDates(dist, log) {
	const file = path.join(dist, "sitemap-0.xml");
	if (!fs.existsSync(file)) return;
	const onServer = Boolean(process.env.VERCEL || process.env.CI);
	const known = fs.existsSync(DATES_FILE) ? JSON.parse(fs.readFileSync(DATES_FILE, "utf8")) : {};
	const today = new Date().toLocaleDateString("en-CA");
	const next = {};
	const changed = [];
	const xml = fs.readFileSync(file, "utf8").replace(/<url><loc>([^<]+)<\/loc>/g, (whole, loc) => {
		const route = new URL(loc).pathname;
		const words = hash(pageWords(fs.readFileSync(path.join(dist, route, "index.html"), "utf8")));
		const same = known[route]?.words === words;
		if (!same) changed.push(route);
		if (!same && onServer) return whole;
		next[route] = same ? known[route] : { changed: today, words };
		return `${whole}<lastmod>${next[route].changed}</lastmod>`;
	});
	fs.writeFileSync(file, xml);
	if (!changed.length) return;
	if (onServer) log(`No sitemap date for ${changed.join(", ")}: build once on your own computer and commit ${DATES_FILE}`);
	else if (process.env.PUBLIC_SHOW_DRAFTS !== "1") {
		fs.writeFileSync(DATES_FILE, JSON.stringify(Object.fromEntries(Object.entries(next).sort(([a], [b]) => (a < b ? -1 : 1))), null, "\t") + "\n");
		log(`New words on ${changed.join(", ")}: dated ${today} in ${DATES_FILE}. Commit it.`);
	}
}

export default function finishBuild() {
	return {
		name: "finish-build",
		hooks: {
			// Listed after sitemap() in astro.config.mjs, so the sitemap is already written when this runs.
			"astro:build:done": async ({ dir, logger }) => {
				const dist = fileURLToPath(dir);
				const log = (m) => logger.info(m);
				sitemapDates(dist, log);
				await pictures(dist, log);
			},
		},
	};
}
