import { createFileRoute } from "@tanstack/react-router";
import Footer from "#/components/Footer";
import About from "#/components/sections/About";
import Contact from "#/components/sections/Contact";
import Experience from "#/components/sections/Experience";
// import Gallery from "#/components/sections/Gallery";
import Hero from "#/components/sections/Hero";
import TechStackSection from "#/components/TechStackSection";
import WorksSection from "#/components/WorksSection";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div className="relative w-full bg-paper text-ink transition-colors duration-500">
			<Hero />
			<About />
			<Experience />
			<WorksSection />
			<TechStackSection />
			{/*<Gallery />*/}
			<Contact />
			<Footer />
		</div>
	);
}
