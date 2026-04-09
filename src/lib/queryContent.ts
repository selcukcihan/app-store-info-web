export type PageKind = "support" | "privacy";

type Section = {
	title: string;
	paragraphs?: string[];
	bullets?: string[];
};

export type QueryPageModel = {
	appName: string;
	description: string;
	email: string;
	errorMessage?: string;
	kind: PageKind;
	otherPageHref: string;
	otherPageLabel: string;
	pageHref: string;
	sampleHref: string;
	sampleLabel: string;
	sections: Section[];
	title: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAMPLE_APP_NAME = "Demo App";
const SAMPLE_EMAIL = "support@example.com";

function normalizeText(value: string | null) {
	return value?.trim().replace(/\s+/g, " ") ?? "";
}

function buildHref(kind: PageKind, appName: string, email: string) {
	const params = new URLSearchParams({
		app: appName,
		email,
	});

	return `/${kind}?${params.toString()}`;
}

function buildSupportSections(appName: string, email: string): Section[] {
	return [
		{
			title: "Contact",
			paragraphs: [
				`Need help with ${appName}? For support requests, bug reports, or general questions, contact ${email}.`,
				`Messages are reviewed as quickly as reasonably possible, and clear issue details help speed up the response.`,
			],
		},
		{
			title: "Before you email",
			bullets: [
				`Make sure you are using the latest version of ${appName}.`,
				`Close and reopen ${appName}, then restart your device if the issue continues.`,
				`Check your network connection and any permissions that ${appName} may require to function properly.`,
			],
		},
		{
			title: "Helpful details to include",
			bullets: [
				`Your device model and iOS version.`,
				`A short description of what happened in ${appName}.`,
				`The steps that led to the issue and whether it can be reproduced.`,
			],
		},
	];
}

function buildPrivacySections(appName: string, email: string): Section[] {
	return [
		{
			title: "Overview",
			paragraphs: [
				`This Privacy Policy explains how ${appName} may handle information in connection with the app experience.`,
				`${appName} may process limited information only as reasonably necessary to operate the app, maintain reliability, and respond to support requests.`,
			],
		},
		{
			title: "Support and communication",
			paragraphs: [
				`If you contact the developer of ${appName}, the information you provide may be used to respond to your message and help resolve the reported issue.`,
				`For privacy-related questions about ${appName}, contact ${email}.`,
			],
		},
		{
			title: "Updates",
			paragraphs: [
				`This Privacy Policy may be updated from time to time to reflect operational, legal, or product changes related to ${appName}.`,
				`Continued use of ${appName} after an update takes effect constitutes acceptance of the revised Privacy Policy.`,
			],
		},
	];
}

export function getQueryPageModel(url: URL, kind: PageKind): QueryPageModel {
	const appName = normalizeText(url.searchParams.get("app"));
	const email = normalizeText(url.searchParams.get("email")).toLowerCase();
	const sampleHref = buildHref(kind, SAMPLE_APP_NAME, SAMPLE_EMAIL);
	const otherKind: PageKind = kind === "support" ? "privacy" : "support";
	const hasValidEmail = EMAIL_PATTERN.test(email);
	const hasValidParams = Boolean(appName) && hasValidEmail;

	if (!hasValidParams) {
		return {
			appName: appName || "Your App",
			description: `A generic ${kind} page rendered from the app and email query parameters.`,
			email: email || "support@example.com",
			errorMessage:
				"Add both query parameters to the URL: `app` for the app name and `email` for a valid contact address.",
			kind,
			otherPageHref: buildHref(otherKind, SAMPLE_APP_NAME, SAMPLE_EMAIL),
			otherPageLabel: `Open sample ${otherKind} page`,
			pageHref: sampleHref,
			sampleHref,
			sampleLabel: `Try sample ${kind} page`,
			sections: [],
			title: `Missing parameters for ${kind} page`,
		};
	}

	const sections =
		kind === "support"
			? buildSupportSections(appName, email)
			: buildPrivacySections(appName, email);

	return {
		appName,
		description:
			kind === "support"
				? `Support information for ${appName}.`
				: `Privacy information for ${appName}.`,
		email,
		kind,
		otherPageHref: buildHref(otherKind, appName, email),
		otherPageLabel: kind === "support" ? "Open privacy page" : "Open support page",
		pageHref: buildHref(kind, appName, email),
		sampleHref,
		sampleLabel: `Example ${kind} link`,
		sections,
		title: kind === "support" ? `Support for ${appName}` : `Privacy Policy for ${appName}`,
	};
}

export function buildPreviewHref(kind: PageKind, appName: string, email: string) {
	return buildHref(kind, appName, email);
}

export const sampleQuery = {
	appName: SAMPLE_APP_NAME,
	email: SAMPLE_EMAIL,
};
