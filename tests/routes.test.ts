import assert from "node:assert/strict";
import test from "node:test";
import { isLocale } from "../src/paraglide/runtime.js";
import { Route } from "../src/routes/$locale.tsx";

const beforeLoad = (Route as unknown as {
	options: {
		beforeLoad: (context: { params: { locale: string } }) => unknown;
	};
}).options.beforeLoad;

test("locale prefix uses ja, not jp", () => {
	assert.equal(isLocale("id"), true);
	assert.equal(isLocale("ja"), true);
	assert.equal(isLocale("jp"), false);
});

test("localized route rejects invalid and base locale prefixes", () => {
	assert.throws(() => beforeLoad({ params: { locale: "jp" } }));
	assert.throws(() => beforeLoad({ params: { locale: "en" } }));
	assert.doesNotThrow(() => beforeLoad({ params: { locale: "id" } }));
	assert.doesNotThrow(() => beforeLoad({ params: { locale: "ja" } }));
});
