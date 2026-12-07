import { Fragment, type ReactNode } from "react";

const TOKEN =
	/(<b>|<\/b>|<em>|<\/em>|<i>|<\/i>|<a\s[^>]*href="([^"]+)"[^>]*>|<\/a>|&amp;)/g;

export default function RichText({ html }: { html: string }) {
	const nodes: ReactNode[] = [];
	let text = "";
	let bold = false;
	let italic = false;
	let quote = false;
	let href: string | null = null;
	let last = 0;
	let key = 0;

	const flush = () => {
		if (!text) return;
		let node: ReactNode = text;
		if (bold) node = <strong>{node}</strong>;
		if (italic) node = <em>{node}</em>;
		if (quote) node = <i>{node}</i>;
		if (href) {
			node = (
				<a className="u" href={href} target="_blank" rel="noopener noreferrer">
					{node}
				</a>
			);
		}
		nodes.push(<Fragment key={key++}>{node}</Fragment>);
		text = "";
	};

	for (const match of html.matchAll(TOKEN)) {
		const index = match.index ?? 0;
		if (index > last) text += html.slice(last, index);
		last = index + match[0].length;

		const token = match[0];
		if (token === "<b>") {
			flush();
			bold = true;
		} else if (token === "</b>") {
			flush();
			bold = false;
		} else if (token === "<em>") {
			flush();
			italic = true;
		} else if (token === "</em>") {
			flush();
			italic = false;
		} else if (token === "<i>") {
			flush();
			quote = true;
		} else if (token === "</i>") {
			flush();
			quote = false;
		} else if (token === "</a>") {
			flush();
			href = null;
		} else if (token === "&amp;") {
			text += "&";
		} else if (token.startsWith("<a ")) {
			flush();
			href = match[2] ?? null;
		}
	}
	if (last < html.length) text += html.slice(last);
	flush();

	return <>{nodes}</>;
}
