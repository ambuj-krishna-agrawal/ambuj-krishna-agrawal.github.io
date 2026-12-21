import React, { useEffect, useMemo, useState } from "react";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Seo from "../components/common/seo";
import ResearchEntry from "../components/articles/researchEntry";
import Reveal from "../components/common/reveal";

import { RESEARCH } from "../lib/content";

import "./styles/articles.css";

const Articles = () => {
	useEffect(() => { window.scrollTo(0, 0); }, []);

	const categories = useMemo(() => {
		const seen = new Set();
		const list = [];
		RESEARCH.forEach((r) => {
			if (r.category && !seen.has(r.category)) {
				seen.add(r.category);
				list.push(r.category);
			}
		});
		return list;
	}, []);

	const [cat, setCat] = useState("All");
	const filtered = cat === "All" ? RESEARCH : RESEARCH.filter((r) => r.category === cat);

	return (
		<>
			<Seo
				page="research"
				path="/articles"
				jsonLd={{
					"@context": "https://schema.org",
					"@type": "ItemList",
					name: "Research by Ambuj Krishna Agrawal",
					itemListElement: RESEARCH.filter((r) => r.link).map((r, i) => ({
						"@type": "ListItem",
						position: i + 1,
						item: {
							"@type": "ScholarlyArticle",
							name: r.title,
							url: r.link,
							author: r.authors || "Ambuj Krishna Agrawal",
						},
					})),
				}}
			/>

			<div className="page-content">
				<NavBar active="articles" />
				<div className="content-wrapper page-inner">
					<h1 className="title">Research</h1>
					<p className="subtitle">
						Papers and notes on agents, evaluation, speech, robotics, and earlier vision work.
					</p>

					<div className="research-filter">
						{["All", ...categories].map((c) => (
							<button
								key={c}
								className={`archive-chip ${cat === c ? "is-active" : ""}`}
								onClick={() => setCat(c)}
							>
								{c}
							</button>
						))}
					</div>

					<div className="research-timeline">
						{filtered.map((r, i) => (
							<Reveal key={r.id} delay={i * 55}>
								<ResearchEntry item={r} />
							</Reveal>
						))}
					</div>

					<Footer />
				</div>
			</div>
		</>
	);
};

export default Articles;
