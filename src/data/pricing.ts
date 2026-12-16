// 2026-11-11, per the user: Starter $39 -> $59, Crew $79 -> $129 (new customers only; anyone already subscribed keeps
// their price). Before that, 2026-10-28: Starter $33 -> $39. This is the ONE place the Starter
// price is typed: scripts/check-site.mjs fails the build if any built page shows a different Starter price.
// These names/prices must stay in sync with bobsdetailing's
// shared/billing.ts TIERS — that's the real billing config; this is just
// the marketing copy for the same three tiers. Re-priced 2026-08-20: Solo
// dropped from $49 to $29/mo to sit at Jobber's real single-user floor
// instead of above it (Jobber's actual entry price is $29-39/mo). Confirmed
// with the user — not a placeholder.
// 2026-08-26: removed "Route planning" (Team) and "Multi-location" (Pro) —
// neither has any implementation in the app, this was real oversell.
// Re-priced again 2026-09-02, per the user's explicit call: each tier set to
// two-thirds of the AI-inclusive competitor price for the closest comparable
// (QuoteIQ, which bundles AI calling/texting into every tier; Jobber's base
// price plus its $29/mo AI Receptionist add-on). Solo $29->$33, Team
// $89->$116, Pro $159->$226. This deliberately prices in the AI
// messaging/calling feature before it's built — see the "(coming soon)"
// line on Solo's features below. Do NOT list it as a live feature in
// bobsdetailing's shared/billing.ts TIERS until it's actually implemented —
// that file's features array gates real access, and the 2026-08-26 note
// above is exactly the mistake to avoid repeating.
//
// Same day, briefly collapsed to one flat $86/mo plan, then reverted back to
// three tiers per the user's explicit call ("I don't want just one plan").
// Immediately after that, the user asked for simpler round numbers —
// Solo $33 (unchanged) / Team $116->$99 / Pro $226->$199 — a deliberate
// step away from the two-thirds-of-competitor math to clean, easy-to-say
// price points; not re-derived from new research. IMPORTANT: this file is
// still AHEAD of bobsdetailing's shared/billing.ts TIERS, which is the real
// Stripe billing config and still charges the ORIGINAL three-tier pricing
// ($29/$89/$159), not these numbers — the user explicitly scoped this
// re-price to morium.one only ("It's not Bob's detailing. It's
// morium.one."), not the real product yet.
export interface PricingTier {
	id: "solo" | "team" | "pro";
	name: string;
	monthlyPrice: number;
	mostPopular?: boolean;
	// One short line under the plan name saying who the plan is for.
	tagline?: string;
	// false = defined but not for sale on the site (Pricing.astro skips it).
	listed?: boolean;
	features: string[];
	// Optional "not on this plan" lines shown under the list. No tier uses it right now.
	notIncluded?: string[];
}

// 2026-09-11: dropped the "1 user" / "Up to 3 users" / "Up to 10 users"
// lines — unlimited users on every tier now (see bobsdetailing's
// shared/billing.ts TIERS/seatLimitFor), matching what's standard among
// detailing-specific CRMs (Urable, OrbisX both do this, called out as a
// selling point). Selling seats was a competitive disadvantage and
// engineering work the product doesn't need; tiers differentiate on
// features now, not headcount.
// Pro dropped 2026-09-13, per the user's explicit call: Team -> Pro was
// +$100/mo for "priority support" and zero additional product capability —
// no copy could make that jump sound reasonable. Nobody was subscribed to
// it (confirmed against bobsdetailing's live subscriptions before removing),
// so there was nothing to migrate. Team keeps its mostPopular badge —
// unchanged, just now also the top tier rather than the middle one.
export const pricingTiers: PricingTier[] = [
	{
		id: "solo",
		// 2026-09-29 names (per the user): Starter / Crew. The ids stay
		// "solo" / "team" to match bobsdetailing's internal plan codes.
		name: "Starter",
		monthlyPrice: 59,
		// 2026-12-11, per the user: Starter holds the owner plus TWO more people (3 total), each a Manager or an Employee, with job
		// assignment and "each employee sees only their own jobs" (both moved from Crew). Crew is unlimited people.
		tagline: "For a solo detailer, or one with a small crew.",
		// 2026-09-27: rewritten to exactly what's built and working today
		// (verified against the app). Rule: a feature is listed only once it
		// ships — no "coming soon" items on a plan people pay for (AI calling
		// lives on the product tour instead). Memberships are built but stay
		// off until they've been tested end to end.
		features: [
			"You + 2 more people (3 total). Each one can be a Manager or an Employee",
			"Assign jobs to your people. They can get a phone alert when you do",
			"Each employee sees only their own jobs",
			"Google review requests, written for you (sent automatically or after you approve)",
			"Rebook reminders, written for you (sent automatically or after you approve)",
			"Online booking page for your customers",
			"Invoices and card payments, paid to your own Stripe account",
			"Appointment reminders and booking emails to your customers",
			"Customer history and revenue reports",
			"Prices by vehicle size",
			"\u201cPowered by Morium\u201d shows on your booking page",
		],
		// 2026-11-16, per the user: no "Before and after job photos (Crew only)" line under Starter. Photos stay listed on Crew.
	},
	{
		id: "team",
		name: "Crew",
		// $99 -> $79 (2026-09-26), matching bobsdetailing's TIERS.team. The
		// "Embeddable booking widget" line is gone: the embed has been on
		// every plan since the B1 fix. Rule going forward: a feature is listed
		// on a tier only once it actually ships.
		// 2026-09-27: NOT FOR SALE on the site (listed: false) — today it adds
		// only photo documentation, $46/mo over Solo, and its "Most popular"
		// badge was a false claim. Comes back when roles + the tech view ship.
		// Still defined here (and still in the app's checkout) so nothing breaks.
		// 2026-09-29: Crew stays unlisted until every feature below is built
		// and tested (tech accounts, job assignment + tech view, calendar by
		// tech, per-tech reports, photo documentation) — listed only once it
		// ships, same rule as always.
		// 2026-09-30: all of it shipped and live-verified in the app (roles
		// plan parts 1–3, enforced in the database) — for sale again.
		listed: true,
		monthlyPrice: 129,
		tagline: "For a detailer with a team.",
		features: [
			"Everything in Starter",
			"Unlimited people",
			"See one person's jobs at a time on the calendar",
			"See your team's week, color-coded by person",
			"See each person's day side by side, and move a job to someone else",
			"Co-owners who can do everything you can, billing too",
			"Custom roles: you pick what each person can see and do",
			"See each person's jobs and revenue, this month and all time",
			"Before and after photos on every job",
			"Hide \u201cPowered by Morium\u201d on your booking page",
		],
	},
];
