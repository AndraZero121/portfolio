import { createFileRoute, notFound } from "@tanstack/react-router";
import HomePage from "#/components/HomePage";
import { isLocale } from "#/paraglide/runtime";

export const Route = createFileRoute("/$locale")({
	beforeLoad: ({ params }) => {
		if (!isLocale(params.locale) || params.locale === "en") {
			throw notFound();
		}
	},
	component: HomePage,
});
