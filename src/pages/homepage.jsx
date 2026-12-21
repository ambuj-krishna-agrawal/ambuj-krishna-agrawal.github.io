import React, { useEffect } from "react";
import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Seo from "../components/common/seo";
import HeroBlock from "../components/homepage/heroBlock";
import HighlightPostcards from "../components/homepage/highlightPostcards";
import RoleTimeline from "../components/homepage/roleTimeline";
import EducationList from "../components/homepage/educationList";

import "./styles/homepage.css";

const Homepage = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<>
			<Seo page="home" path="/" />

			<div className="page-content">
				<NavBar active="home" />
				<div className="content-wrapper page-inner homepage">
					<HeroBlock />
					<HighlightPostcards />
					<RoleTimeline />
					<EducationList />
					<Footer />
				</div>
			</div>
		</>
	);
};

export default Homepage;
