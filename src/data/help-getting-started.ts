// Help Center: the "Using Morium" articles (first ten, published 2026-11-16). Same rules as help.ts:
//  - Only what works in the app today. Button and menu names are copied from the app's code.
//  - Email is how Morium sends follow-ups. A text is something the owner sends from their own phone.
//  - Plain words, no long dashes (a build check fails if one slips in).
// Text accepts **bold** and [label](/path or https://link) (see src/lib/richText.ts).
import type { HelpArticle } from "./help";
import { pricingTiers } from "./pricing";

// Prices for the roles page come from the one price list, never typed here.
const planPrice = (id: string) => `$${pricingTiers.find((t) => t.id === id)?.monthlyPrice ?? ""}/mo`;

export const usingMoriumArticles: HelpArticle[] = [
	{
		slug: "your-first-10-minutes",
		title: "Your first 10 minutes in Morium",
		seoTitle: "Your First 10 Minutes in Morium | Morium Help",
		description:
			"Add your business details and services, then copy your booking link. About 10 minutes, and you do not need to set up everything today.",
		summary: "Business details, services and prices, then your booking link.",
		keywords: ["start", "setup", "set up", "first", "begin", "new", "getting started", "mailing address", "services"],
		lead:
			"Add your business name, phone, mailing address and your services with prices, then copy your booking link. About 10 minutes, and you do not need to set up everything today.",
		sections: [
			{
				heading: "What you will do",
				paragraphs: ["Set up the few things that make your booking link work."],
				steps: [
					"Open Morium and log in. You land on the Overview.",
					"Tap **Settings**, then the **Business** section. Add your business name, phone number and your **mailing address**. A P.O. box or a UPS Store box is fine. Morium needs a mailing address before it can send review requests and rebook reminders, because the law (CAN-SPAM) says every marketing email must show one.",
					"Still in Settings, open the **Services** section. Add the services you sell and a price for each. If your price changes by vehicle size, set the sizes there too (Settings, Services, **Vehicle Classes**).",
					"Go back to the Overview. Under **Your booking link**, tap **Copy link**. That is the link customers use to ask for a booking.",
					"Open the link with **Open** to see what your customers see.",
				],
			},
			{
				heading: "Next",
				bullets: [
					"[Share your booking link](/help/share-your-booking-link/)",
					"[Put Morium on your phone's home screen](/help/put-morium-on-your-home-screen/)",
				],
			},
		],
		related: ["share-your-booking-link", "put-morium-on-your-home-screen", "where-things-are-in-settings"],
	},

	{
		slug: "put-morium-on-your-home-screen",
		title: "Put Morium on your phone's home screen",
		seoTitle: "Add Morium to Your Phone's Home Screen | Morium Help",
		description: "Add Morium to your home screen so it opens like an app. iPhone: Safari, Share, Add to Home Screen. Android: Chrome, Install.",
		summary: "Open Morium like an app from your home screen, iPhone or Android.",
		keywords: ["home screen", "app", "install", "iphone", "android", "phone", "shortcut", "icon"],
		lead:
			"Add Morium to your home screen so it opens like an app. iPhone: Safari, Share, Add to Home Screen. Android: Chrome, Install (or the menu, Add to Home screen).",
		sections: [
			{
				heading: "iPhone",
				steps: ["Open Morium in Safari.", "Tap the **Share** button.", "Tap **Add to Home Screen**, then **Add**."],
			},
			{
				heading: "Android",
				steps: [
					"Open Morium in Chrome.",
					"When Morium shows its install bar at the top, tap **Install**.",
					"If you do not see the bar, tap the **⋮** menu in Chrome, then tap **Add to Home screen** (it may say **Install app**).",
				],
				paragraphs: ["You can close the install bar with the small X. It stays closed."],
			},
		],
		related: ["your-first-10-minutes", "share-your-booking-link"],
	},

	{
		slug: "share-your-booking-link",
		title: "Share your booking link",
		seoTitle: "Share Your Morium Booking Link | Morium Help",
		description:
			"Your booking link is one web address on the Overview. Put it in your Instagram bio, Google profile, texts, emails and on cards.",
		summary: "Where to find your booking link and where to put it.",
		keywords: ["booking link", "share", "instagram", "google business profile", "text", "email", "link", "copy", "form style", "classic", "cards", "service photos", "category"],
		lead:
			"Your booking link is one web address on the Overview. Put it in your Instagram bio, Google profile, texts, emails and on cards. Customers send a request and you confirm it.",
		sections: [
			{
				heading: "What it does",
				paragraphs: [
					"Customers open your link, pick their vehicle size, service and day, and send a request. Every request shows up in your **Bookings** tab and you confirm it.",
					"Where to find it: the Overview, under **Your booking link**.",
				],
			},
			{
				heading: "Where to put it",
				bullets: [
					"Your Instagram bio.",
					"Your Google Business Profile (the website button).",
					"A text message to a customer. Tap **Text booking link**: your phone's Messages app opens with the words ready and you press Send yourself. **Copy message** copies the same words.",
					"An email. Tap **Email booking link**, choose a customer or type an email address, and send.",
					"Business cards and flyers.",
				],
			},
			{
				heading: "Choose how your booking form looks: Classic or Cards",
				bullets: [
					"**Classic** is one short form with a list of services. Every business starts with it.",
					"**Cards** shows your services first, each with a photo. The customer taps **Choose**, then answers the same questions.",
				],
				paragraphs: [
					"To change it, open **Settings**, then **Booking form**. Under **Form style** pick one and tap **Save booking form**. It changes your booking link, your website button and the form on your own website. You don't have to paste any code again.",
				],
			},
			{
				heading: "Add photos and groups for Cards",
				steps: [
					"Open **Settings**, then **Services**. Under a service, tap **Photo and category**.",
					"Tap **Upload photo** and pick a picture: PNG, JPG or WebP, up to 10 MB.",
					"To group your services, give them a category, like Interior or Exterior. You can add a short description too.",
					"Tap **Save** on that service. It saves the price, photo, category and description together.",
				],
				paragraphs: [
					"All of it is optional. A service with no photo shows your logo, or a drawing of a car if you have no logo. With two or more categories, customers get a button for each one. With 8 or more services, they get a search box too.",
				],
			},
			{
				heading: "Already have a website?",
				paragraphs: ["See [Add Morium booking to your website](/help/add-booking-to-your-website/)."],
			},
		],
		related: ["your-first-10-minutes", "add-a-booking-yourself", "add-booking-to-your-website"],
	},

	{
		slug: "add-a-booking-yourself",
		title: "Add a booking yourself",
		seoTitle: "Add a Booking Yourself in Morium | Morium Help",
		description: "For a customer who booked by phone or in person: Bookings tab, Add a Booking Manually. Only the name and the date are required.",
		summary: "Put a phone or in-person booking on your calendar.",
		keywords: ["add booking", "manual", "phone", "in person", "calendar", "new booking", "bookings"],
		lead:
			"For a customer who booked by phone or in person: Bookings tab, Add a Booking Manually. Only the customer's name and the date are required.",
		sections: [
			{
				heading: "Steps",
				steps: [
					"Open the **Bookings** tab.",
					"Open **Add a Booking Manually**.",
					"Fill in the customer's **Full Name** and the **Date**. These two are required. Add the phone, email, vehicle, service, vehicle class, time and where the job is (**At the shop** or the customer's **Service Address**) if you have them.",
					"Tap **Add Booking**.",
				],
			},
			{
				heading: "What happens next",
				paragraphs: [
					"The booking appears in your list and on the calendar. If the customer gave an email, they get the usual confirmation emails the same as an online booking.",
				],
			},
		],
		related: ["share-your-booking-link", "send-an-invoice-and-get-paid"],
	},

	{
		slug: "google-review-requests",
		title: "Ask customers for Google reviews",
		seoTitle: "Google Review Requests in Morium: Turn Them On | Morium Help",
		description:
			"Turn on review requests in Settings, Follow-ups. You need your Google review link and your mailing address. Approve each one or send automatically.",
		summary: "Turn on review requests, and choose to email it for you or send it yourself.",
		keywords: ["google review", "reviews", "review request", "follow-up", "follow-ups", "automatic", "approve"],
		lead:
			"Turn them on in Settings, Follow-ups. Needs your Google review link and your mailing address. They wait in Follow-Ups for you to send, or tick Email them for me automatically. One request per job.",
		sections: [
			{
				heading: "How it works",
				paragraphs: [
					"After a job, Morium writes a message asking the customer for a Google review. It uses your own words if you change the message.",
				],
			},
			{
				heading: "Turn it on",
				paragraphs: ["Open **Settings**, then the **Follow-ups** section."],
				steps: [
					"Under **Google review requests**, tick **Send review requests**.",
					"Paste your **Google review link**. To get it: search your business name on Google while signed in to the account that manages it, tap **Share** on your Business Profile, and copy the review link. It looks like https://g.page/r/.../review. No Google Business Profile yet? Leave it blank. Review requests wait until you add one.",
					"Choose **Send it this many days after the job**. 0 means right when you mark the job done. Each job gets one request, never repeated.",
					"Pick how it goes out. Leave **Email them for me automatically** unticked (the default) and Morium writes it and puts it in the **Follow-Ups** tab under **Ready to send**. You read it, change the words if you like, then tap **Email** or **Text**. Text opens your own Messages app with the words ready, and you press Send. Tick the box and Morium emails every customer who has an email on file when it is time. Review requests also need your Google review link in Settings. Until it's added, they wait in Follow-Ups as paused. Only jobs that become due after you save are sent this way. Texts are never automatic. Customers who unsubscribed are never emailed.",
					"Save.",
				],
				note: {
					title: "Before anything is sent",
					text:
						"Every email shows your mailing address and an unsubscribe link. Nothing is sent until your Google review link and mailing address are saved. If you tick the box before they are saved, Settings tells you, and your daily reminder says how many follow-ups are paused.",
				},
			},
		],
		related: ["rebook-reminders", "your-first-10-minutes", "getting-help"],
	},

	{
		slug: "rebook-reminders",
		title: "Rebook reminders",
		seoTitle: "Rebook Reminders in Morium | Morium Help",
		description:
			"A time for another detail email a set number of days after a job. Same settings and choices as review requests, once per job.",
		summary: "A time for another detail email, a set number of days after a job.",
		keywords: ["rebook", "reminder", "repeat customers", "follow-up", "follow-ups", "already booked"],
		lead:
			"A rebook reminder is a time for another detail email to a past customer. It uses the same settings and choices as review requests. Once per job, skipped if the customer booked again.",
		sections: [
			{
				heading: "Turn it on",
				paragraphs: ["Open **Settings**, then the **Follow-ups** section, then **Rebook reminders**."],
				steps: [
					"Tick **Send rebook reminders**.",
					"Choose **Send it this many days after the job** (how long to wait before reminding).",
					"Pick how it goes out with the **Email them for me automatically** box, the same as for review requests.",
					"Save.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"A reminder is sent once per job, never repeated.",
					"It is skipped if the customer has booked again.",
					"If you already set up their next detail by phone or in person, open the **Follow-Ups** tab and tap **Already booked** on that customer so no reminder goes out.",
					"You can change the days later, in the Follow-Ups tab under **When follow-ups go out**. A new number applies to everyone who is still waiting.",
				],
			},
		],
		related: ["google-review-requests", "add-a-booking-yourself"],
	},

	{
		slug: "how-follow-ups-work",
		title: "How follow-ups work",
		seoTitle: "How Follow-Ups Work in Morium | Morium Help",
		description:
			"Review requests and rebook reminders either email the customer for you or wait for you to send them. One reminder a day tells you what is waiting or paused.",
		summary: "Email it for you, or send it yourself, plus the daily reminder.",
		keywords: ["follow-up", "follow-ups", "text", "email", "reminder", "notification", "review request", "rebook", "send it myself", "automatic", "paused", "undo"],
		lead:
			"Morium writes a review request or a rebook reminder after a job. For each one you choose whether Morium emails the customer for you, or whether it waits for you to send it yourself.",
		sections: [
			{
				heading: "Your two choices",
				paragraphs: ["They are in **Settings**, then **Follow-ups**, under **Google review requests** and **Rebook reminders**."],
				bullets: [
					"**Box ticked (Email them for me automatically).** We email the customer when it is time. Only jobs that become due after you save are emailed this way. If a follow-up is more than a day late, it waits for you as a draft instead of going out late.",
					"**Box not ticked (the default).** It waits in the **Follow-Ups** tab under **Ready to send**. You tap **Email** or **Text**. Text opens your own Messages app with the words ready, and you press Send.",
				],
			},
			{
				heading: "Customers with no email",
				paragraphs: [
					"A customer with a phone number and no email waits as a text in the Follow-Ups tab, whichever choice you made. Nobody is emailed. You send it yourself. If you have not sent it after 14 days, it goes away.",
				],
			},
			{
				heading: "The reminder for you",
				paragraphs: [
					"If follow-ups are waiting, Morium reminds you once a day on your phone, at the time you pick under **Reminder for you** in Settings, Follow-ups. Turn on notifications with the bell at the top of the page. If no phone is set up for notifications, we email you instead. You never get one when nothing is waiting.",
					"If follow-ups are paused because your mailing address or Google review link is not saved, the reminder says how many are paused and what to add.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"We never send two for the same job.",
					"Customers who opted out never get one.",
					"To email for you, we need your mailing address. Review requests also need your Google link.",
					"If you tapped **Text** or **Skip** by mistake, **Undo** is in the Follow-Ups tab, under **Recently sent** or **Skipped reminders**.",
					"You can change any of this any time. It only changes what happens next.",
				],
			},
		],
		related: ["google-review-requests", "rebook-reminders", "where-things-are-in-settings"],
	},

	{
		slug: "send-an-invoice-and-get-paid",
		title: "Send an invoice and get paid",
		seoTitle: "Send an Invoice and Get Paid in Morium | Morium Help",
		description:
			"Invoices tab, New invoice. Save as draft, email the pay link, copy the pay link, or save as paid. Card payments need Stripe connected once.",
		summary: "Make an invoice and take card, cash, Zelle or check.",
		keywords: ["invoice", "pay", "payment", "stripe", "card", "cash", "zelle", "check", "pay link", "paid"],
		lead:
			"Invoices tab, New invoice, then save as draft, email the pay link, copy the pay link, or save as paid. Card payments need Stripe connected once. Cash, Zelle and check work without it.",
		sections: [
			{
				heading: "Card payments (optional)",
				paragraphs: [
					"To let customers pay by card, connect Stripe once. Open the **Invoices** tab and, under **Card payments**, follow the steps. The money goes straight to your own Stripe account and Morium never holds it. Everything else in Morium works without Stripe: you can take cash, Zelle, check or card in person.",
				],
			},
			{
				heading: "Make an invoice",
				paragraphs: ["Tap **New invoice**, pick the customer and the service, check the lines, add tax if you charge it, and choose:"],
				bullets: [
					"**Save as draft**: keep it for later.",
					"**Save & email pay link**: the customer gets an email with a link to pay by card. (Needs Stripe connected.)",
					"**Save & copy pay link**: copies the link so you can send it yourself, for example in a text. (Needs Stripe connected.)",
					"**Save as paid**: for cash, Zelle, check, card in person or other. Pick the method.",
				],
			},
			{
				heading: "Where it shows up",
				paragraphs: [
					"You will see the invoice under **Sent, waiting for payment**, then **Paid**. An invoice that is late shows under **Overdue**.",
				],
			},
		],
		related: ["add-a-booking-yourself", "where-things-are-in-settings"],
	},

	{
		slug: "add-people-to-your-team",
		title: "Add people to your team",
		seoTitle: "Add People to Your Team in Morium | Morium Help",
		description:
			"Settings, Account, Team: enter name, email and role, then Send Invite. Manager runs the business, Employee sees only their jobs.",
		summary: "Invite a manager or an employee and choose what they see.",
		keywords: ["team", "employee", "manager", "invite", "role", "roles", "staff", "crew", "co-owner", "permissions"],
		lead:
			"Settings, Account, Team: enter name, email and role, tap Send Invite. A Manager runs the day without your business settings or billing. An Employee sees only their jobs. Co-owner and custom roles are Crew plan only.",
		sections: [
			{
				heading: "Invite someone",
				paragraphs: [
					"Open **Settings**, then the **Account** section, and find **Team**. Your plan sets how many people you can have (Starter: you + 2 more people; Crew: as many as you want).",
				],
				steps: [
					"Under the invite form enter their **Name**, **Email** and **Role**.",
					"Tap **Send Invite**. They get an email to set a password.",
				],
			},
			{
				heading: "The roles",
				bullets: [
					"**Manager** runs the day, not the business: bookings, calendar, customers, invoices and follow-ups. A Manager never sees your business settings, and cannot change the plan or billing, connect Stripe, export data or delete the business. You can let Managers see revenue, and invite and remove Employees, under **What Managers and Employees can do** in Account. (Starter includes up to 2 Managers.)",
					"**Employee** sees only the jobs assigned to them on a simple Jobs page, and can mark them done. In the same place in Account you can let Employees send reminders and follow-ups for those jobs. Before and after job photos are Crew only.",
					"**Owner** (a co-owner, Crew only) is fully equal to you, including billing.",
					"**Custom roles** (Crew only) let you choose exactly what a person sees, under Settings, Account, Roles.",
				],
			},
			{
				heading: "Small things",
				paragraphs: [
					"Use **Edit name** on someone's row so they show by name instead of email. Use **View as this role** to see the app the way they see it. It is only a preview.",
				],
			},
		],
		related: ["roles-on-starter-and-crew", "where-things-are-in-settings", "getting-help"],
	},

	{
		slug: "roles-on-starter-and-crew",
		title: "Roles on Starter and Crew",
		seoTitle: "Roles on Starter and Crew: Who Sees What | Morium Help",
		description:
			"What a Manager and an Employee can do on Starter, the switches you can turn on, and how Crew lets you build your own roles. With examples.",
		summary: "Who sees what on each plan, and which plan fits your team.",
		keywords: ["roles", "manager", "employee", "permissions", "who sees what", "starter", "crew", "custom roles", "revenue", "team", "switches", "employee reminders", "employee follow-ups"],
		lead:
			"Starter comes with two ready-made roles, Manager and Employee, plus three switches. That covers most small teams. Crew lets you build your own roles for the times one person needs something different.",
		sections: [
			{
				heading: "Starter: Manager and Employee",
				paragraphs: ["Starter holds you plus 2 more people. Each one is a Manager or an Employee, and you can have up to 2 Managers."],
				bullets: [
					"**Manager** runs the day, not the business. They see and change bookings, the calendar, customers, invoices and follow-ups, and they can give jobs to people. They see the team. They never see your business settings, billing or the plan.",
					"**Employee** sees only the jobs given to them, on a simple Jobs page, with what they need to do the work. They can mark a job done. An Employee sees the price of their own jobs, but no invoices, no totals and no customer list.",
				],
			},
			{
				heading: "The switches",
				paragraphs: [
					"Open **Settings**, then **Account**, and find **What Managers and Employees can do**. Each switch is for everyone in that role, and all three start off. Only an owner can turn them on. They do not change roles you make yourself on Crew.",
				],
				bullets: [
					"**Can see revenue** (Managers): totals, charts, each person's revenue and each customer's lifetime spend. Off, a Manager still sees each job's price and each invoice.",
					"**Can invite and remove Employees** (Managers): a Manager can add and remove Employees, never Managers or owners.",
					"**Can send reminders and follow-ups** (Employees): an Employee can email an appointment reminder, a review request or a rebook reminder from their Jobs page, only for jobs assigned to them. They can send at most one reminder a day for a job, and they can't change the words. A customer who unsubscribed never gets a review request or a rebook reminder.",
				],
				images: [
					{ src: "/images/help/roles-switches-light.png", alt: "The What Managers and Employees can do card in Settings with three switches, Can see revenue, Can invite and remove Employees, and Can send reminders and follow-ups, all off.", caption: "Settings, Account: the three switches." },
					{ src: "/images/help/roles-manager-home-light.png", alt: "A Manager's Home screen with job counts and no revenue cards.", caption: "A Manager's Home with Can see revenue off." },
				],
			},
			{
				heading: "Crew: build your own roles",
				paragraphs: [
					"On Crew you can make roles of your own under **Settings**, then **Account**, then **Roles**. For each part of the business (Jobs, Customers, Money, Marketing, Settings, Team and Revenue) you pick what the role can do: none, look only, or look and change.",
					"Start from a ready-made one if you like: **Lead Tech**, **Office / Scheduler** or **Bookkeeper**. Crew also has co-owners, more than 2 Managers and as many people as you want.",
				],
				images: [{ src: "/images/help/roles-crew-editor-light.png", alt: "The Roles card on Crew with a role being edited, a choice for each part of the business.", caption: "Crew: a custom role, one choice for each part." }],
			},
			{
				heading: "Side by side",
				table: {
					head: ["", `Starter (${planPrice("solo")})`, `Crew (${planPrice("team")})`],
					rows: [
						["People", "You + 2 more", "As many as you want"],
						["Manager and Employee", "Yes", "Yes"],
						["Managers", "Up to 2", "As many as you want"],
						["Switches for Managers", "Yes", "Yes"],
						["Let Employees send reminders and follow-ups", "Yes", "Yes"],
						["Give jobs to people", "Yes", "Yes"],
						["Employees see only their own jobs", "Yes", "Yes"],
						["Custom roles", "No", "Yes"],
						["Each person's day side by side", "No", "Yes"],
						["Co-owners", "No", "Yes"],
						["Before and after job photos", "No", "Yes"],
					],
				},
			},
			{
				heading: "Which do I need?",
				bullets: [
					"**You and a helper who does the jobs.** Starter. Make your helper an Employee. They see only their own jobs, and no invoices or totals.",
					"**You, someone who answers the phone and books jobs, and a tech.** Starter. Make the office person a Manager and the tech an Employee. Turn on Can see revenue only if you want them to see the numbers.",
					"**A bookkeeper who needs invoices and reports but should not change jobs, or a team bigger than 3.** Crew. Start from the Bookkeeper role, or add as many people as you need.",
				],
			},
			{
				heading: "Only you can do these",
				paragraphs: [
					"Billing, the plan, connecting Stripe, exporting your data, deleting the business, adding Managers or owners, and the switches above stay with owners on every plan.",
				],
			},
		],
		related: ["add-people-to-your-team", "assign-a-job-to-a-teammate", "let-employees-send-their-own-invoices"],
	},

	{
		slug: "where-things-are-in-settings",
		title: "Where things are in Settings",
		seoTitle: "Where Things Are in Morium Settings | Morium Help",
		description: "A short map of the six Settings sections: Business, Services, Booking form, Follow-ups, Website and Account.",
		summary: "A one-screen map of the six Settings sections.",
		keywords: ["settings", "where", "find", "map", "business", "services", "account", "brand", "logo", "payment methods"],
		lead: "A short map so nothing is hard to find. Settings has six sections across the top.",
		sections: [
			{
				heading: "The six sections",
				bullets: [
					"**Business**: name, phone, email, mailing address, brand color and logo (**Your brand**), and how you work (at the customer, at your shop, or both), your service area and travel fee. Payment methods are here too.",
					"**Services**: what you sell (**Services & Add-Ons**), the prices, and each service's photo and category. Vehicle Classes are here.",
					"**Booking form**: how your booking form looks (**Form style**) and which optional questions it asks.",
					"**Follow-ups**: appointment reminders, **Google review requests**, **Rebook reminders** and how they go out.",
					"**Website**: the Book now button and the booking form to put on your own website.",
					"**Account**: your plan and the free trial (**Cancel plan** is here), your **Team** and roles, the activity log, and **Appearance**. The **Dark mode** switch in Appearance picks light or dark. Pages like login and your Jobs page also have a small button for it: a moon on a light page, a sun on a dark page. Tap it to switch. Its label says what a tap does, like Switch to dark mode.",
				],
			},
		],
		related: ["your-first-10-minutes", "add-people-to-your-team", "google-review-requests"],
	},

	{
		slug: "delete-a-customer-permanently",
		title: "Delete a customer permanently",
		seoTitle: "Delete a Customer Permanently | Morium Help",
		description:
			"Archive a customer, then erase them for good. Their details go, your jobs and invoices stay as Deleted customer, and your totals do not change.",
		summary: "Erase a customer's details for good and keep your numbers.",
		keywords: ["delete customer", "erase", "remove customer", "archive", "privacy", "customer data", "delete data", "permanently"],
		lead:
			"When a customer asks you to delete their information, you can erase them from Morium for good. Their details go away. Your jobs and invoices stay, shown as Deleted customer, so your revenue and totals do not change.",
		sections: [
			{
				heading: "Who can do it",
				paragraphs: [
					"Only an owner (and a second owner on Crew). Managers and employees do not see the button. It also does not work while you are previewing another role.",
				],
			},
			{
				heading: "Steps",
				steps: [
					"Open the **Customers** tab.",
					"Tap **Archive** next to the customer. A customer has to be archived first.",
					"Scroll down and open **Archived Customers**.",
					"Tap **Delete permanently** next to the customer.",
					"Read the box. It shows how many jobs and invoices stay and what will be erased.",
					"If they have an open job, tick **Cancel their open jobs too**. No cancellation email is sent to them.",
					"Tick **I understand this can't be undone**, then tap **Delete permanently**.",
				],
			},
			{
				heading: "Delete several at once",
				paragraphs: [
					"In **Archived Customers**, tick the ones you want, then tap **Delete selected permanently**. You can do up to 25 at a time. The box shows who can't be deleted yet and why.",
					"Deleting 2 or more customers at once emails every owner.",
				],
			},
			{
				heading: "What stays",
				bullets: [
					"Their jobs and invoices, shown as **Deleted customer**. Every amount and date stays the same.",
					"Your revenue and totals. They do not change.",
				],
			},
			{
				heading: "What is erased",
				bullets: [
					"Their name, phone number, email and notes.",
					"Their vehicles, their messages and the copies of emails sent to them.",
					"Pictures of their jobs, and any draft invoices.",
					"Their name, email and phone number where they appear in your notes and your activity log. Those become **Deleted customer**.",
				],
			},
			{
				heading: "When Morium will not do it yet",
				paragraphs: ["Morium tells you why in the box and nothing is erased. Fix it and try again."],
				bullets: [
					"The customer is not archived yet. Archive them first.",
					"They have an active membership. Cancel it first.",
					"They have an invoice with money still owed. Collect it or void it first.",
					"They have an open job. Tick **Cancel their open jobs too** in the box, or finish or cancel the job first.",
					"They have an open job with a deposit or payment already on it. Refund it or finish the job first.",
					"A message to them is being sent right now. Try again in a few minutes.",
				],
			},
			{
				heading: "Good to know",
				paragraphs: [
					"This can't be undone.",
					"This also removes the details Morium holds. It can't erase payment records kept by Stripe, emails that were already delivered to inboxes, or the email service's own send logs. Backups can keep a copy for up to 7 days.",
				],
			},
		],
		related: ["your-first-10-minutes", "where-things-are-in-settings", "getting-help"],
	},

	{
		slug: "import-customers-and-jobs",
		title: "Import your customers and jobs",
		seoTitle: "Import Your Customers and Jobs | Morium Help",
		description: "Bring your customers and jobs into Morium from a spreadsheet. See a preview first, nothing is messaged, and an import with jobs can be undone.",
		summary: "Bring your list in from another app or a spreadsheet.",
		keywords: ["import", "spreadsheet", "csv", "excel", "xlsx", "columns", "first name", "last name", "move", "switch", "upload", "customers", "jobs", "history", "undo"],
		lead: "Moving from another app or a spreadsheet? You can bring your list into Morium. You see a preview before anything is saved.",
		sections: [
			{
				heading: "Who can do it",
				paragraphs: ["Anyone who can change customers can import a list of customers. Only owners, including co-owners, can import jobs."],
			},
			{
				heading: "Where it is",
				paragraphs: ["Open the **Customers** tab and scroll down to **Import customers and jobs**. Without job access the box says **Import customers**."],
			},
			{
				heading: "The columns",
				paragraphs: [
					"Your sheet needs a row of column names. A title above it is fine. Only the customer's name is needed, as **Name**, or as **First name** and **Last name**.",
					"Your column names can be different from ours. Morium knows many common ones, like Mobile for Phone. You can check and change how each column was read before anything is saved.",
					"Use one row for each job. A customer with three jobs gets three rows. To see how it should look, open **How to set up your sheet** and tap **Download a sample sheet**.",
					"An Excel file (.xlsx) and a CSV file both work. If you have an older Excel file (.xls), save it as .xlsx or CSV first. You can bring in up to 2,000 rows at a time.",
					"For **Paid**, type yes if paid in full, the amount if partly paid, or leave it blank. Cash, Card or Venmo means paid in full if the job is done. If the job is still to come, it is kept as a note. For **Status**, use completed, scheduled or cancelled, or leave it blank.",
				],
				bullets: ["About the customer: Name, Phone, Email, Vehicle, Notes, Past visits, Past spend.", "About a job: Date, Start time, Service, Price, Paid, Address, Status."],
			},
			{
				heading: "Steps",
				steps: [
					"Choose your Excel or .csv file, or paste your list. If your Excel file has more than one sheet with something in it, pick one under **Which sheet?**",
					"Tap **Check my list**. Nothing is saved yet.",
					"Check how your columns were read. See the next part.",
					"Read **What will happen**. It shows what is new, what is skipped and what needs fixing.",
					"If a service is not in your list, pick what it should be. A new service you add shows on your booking page.",
					"Tap **Import**.",
				],
			},
			{
				heading: "Check how your columns were read",
				paragraphs: [
					"The preview starts with a line like **We read 6 columns. Check how**. Tap it to see each column in your sheet, the first thing in it, and what Morium read it as.",
					"If Morium does not know a column, it starts as **Leave out** and the list opens by itself, so you can see what is missing.",
					"To change one, pick what it is from the box next to it. Morium checks your list again. Nothing is saved until you tap **Import**.",
					"A date typed in your notes stays a note. To bring it in as a job, put the date in its own column called **Date**.",
				],
			},
			{
				heading: "Where everything lands",
				bullets: [
					"Past jobs show as completed. You find them on the **Bookings** tab and under **Customer History** on the **Customers** tab, and they count on your **Overview**.",
					"Jobs for today and later show on the **Calendar**.",
					"Paid and partly paid jobs get invoices with the payment recorded.",
					"Recent past jobs can show in **Follow-Ups**.",
				],
			},
			{
				heading: "Importing does not message anyone",
				paragraphs: [
					"Importing never emails or texts your customers.",
					"Upcoming jobs get no appointment reminders unless you tick **Send the usual reminders for these upcoming jobs**.",
					"Past jobs you import never send follow-ups by themselves. You choose to send them from **Follow-Ups**.",
					"An upcoming job you import acts like any other job after it is done.",
				],
			},
			{
				heading: "Which past jobs show in Follow-Ups",
				bullets: ["Review request: only for jobs done in the last 14 days.", "Rebook reminder: only for jobs done in the last 90 days."],
			},
			{
				heading: "Customers you already have",
				paragraphs: [
					"Importing the same sheet again adds nothing twice. Morium skips customers and jobs it already has.",
					"It matches customers by phone or email. It never changes their name, phone or email. If your sheet has jobs for a customer who already has saved past visits or spend, the preview asks how to count them.",
					"If the same phone or email is in your sheet more than once, those rows become one customer. Anything different, like a second car, is kept in their notes.",
					"Rows with no phone or email are added as new customers. If the name matches someone you already have, the preview points it out.",
				],
			},
			{
				heading: "Messy spreadsheet? Use AI",
				paragraphs: ["Open **Messy spreadsheet? Use AI to fix it**, copy the prompt, paste it into an AI tool with your spreadsheet, then paste the result back into Morium."],
				note: {
					title: "Your customers' details",
					text: "This shares your customers' names, phones and emails with the AI service you use. Only do it if you are OK with that.",
				},
			},
			{
				heading: "Undo an import",
				paragraphs: ["Owners can undo an import that had job columns. A list with only customer columns cannot be undone."],
				steps: [
					"Open **Past imports and Undo**.",
					"Tap **Undo** next to the import. You see what will be removed and what will be kept.",
					"Tick **Yes, remove them. This cannot be reversed.** Then tap **Undo this import**.",
				],
			},
			{
				heading: "What Undo removes and keeps",
				paragraphs: [
					"Undo removes the jobs, payments, customers, vehicles and services that the import added.",
					"It keeps anything you have used or changed since, because removing it would lose real work. The list tells you why each one was kept. Each import can be undone once, and every owner gets an email when it happens.",
				],
				bullets: ["A job you changed, or one with photos or add-ons.", "A job whose follow-up or message went out.", "A job with an invoice you made, changed or sent.", "A customer with a job or membership that stays."],
			},
		],
		related: ["clear-your-customer-list", "the-customers-tab", "export-bookings-and-customers"],
	},

	{
		slug: "clear-your-customer-list",
		title: "Clear your customer list",
		seoTitle: "Clear Your Customer List | Morium Help",
		description: "Erase your customers for good while their jobs and invoices stay. Who can do it, what is erased, who gets skipped and what happens after.",
		summary: "Erase all your customers for good and keep your numbers.",
		keywords: ["clear", "delete all", "erase", "remove customers", "start over", "customer list", "privacy", "permanently"],
		lead: "**Clear customer list** erases your customers for good. Their jobs and invoices stay, without their names. It cannot be undone.",
		sections: [
			{
				heading: "Who can do it",
				paragraphs: ["Only owners, including co-owners. It does not work while you are previewing a role or if your account is read-only."],
			},
			{
				heading: "Steps",
				steps: [
					"Open the **Customers** tab and scroll to the bottom. Tap **Clear customer list**.",
					"Tap **Download your customers first**. This saves an Excel file of your list.",
					"Read what stays, what is erased and who will be skipped.",
					"If some customers have open jobs, you can tick **Cancel their open jobs too**. No cancellation email is sent.",
					"Type **DELETE** in capital letters.",
					"Tap the **Erase** button. Keep the page open until it finishes.",
				],
			},
			{
				heading: "What stays",
				bullets: ["Jobs and invoices, shown as **Deleted customer**. Amounts and dates do not change.", "Your revenue and totals."],
			},
			{
				heading: "What is erased",
				bullets: ["Names, phone numbers, emails and notes.", "Vehicles, messages, job pictures and draft invoices."],
				paragraphs: ["Morium cannot erase payment records kept by Stripe, emails already delivered, or the email service's own send logs. Backups can keep a copy for up to 7 days."],
			},
			{
				heading: "Who gets skipped",
				paragraphs: ["A customer is skipped, with the reason shown, if any of these are true."],
				bullets: [
					"They have an active membership.",
					"They have an invoice with money still owed.",
					"A message to them is being sent right now.",
					"They have a paid deposit on an open job.",
					"They have an open job and you did not tick **Cancel their open jobs too**.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"Every owner gets an email afterward.",
					"You have to wait 10 minutes before you can run it again.",
					"Customers added while it is running are not touched.",
					"If the page closes in the middle, the rest are left as they were. Open it again to finish. You may need to wait 10 minutes first.",
				],
			},
		],
		related: ["delete-a-customer-permanently", "export-bookings-and-customers", "import-customers-and-jobs"],
	},

	{
		slug: "assign-a-job-to-a-teammate",
		title: "Assign a job to a teammate",
		seoTitle: "Assign a Job to a Teammate in Morium | Morium Help",
		description:
			"Pick who does a job from the booking details or the Customers tab, on every plan once you have a teammate. On Crew, also from the team calendar.",
		summary: "Give a job to someone on your team, or take it back.",
		keywords: ["assign", "assigned to", "teammate", "employee", "job", "crew", "who does the job", "unassigned", "team calendar", "by person", "move a job"],
		lead:
			"You can give any job to someone on your team. They will see it on their Jobs page. It works on every plan.",
		sections: [
			{
				heading: "Who can do it",
				paragraphs: [
					"The owner, and anyone whose role is allowed to change jobs, like a Manager. You need at least one teammate. The **Assigned to** line and the **Assign to** button only show up once you have one. If you have no teammate yet, add one under **Settings**, then **Account**, then **Team**.",
				],
			},
			{
				heading: "From a booking",
				steps: [
					"Open the booking to see its details.",
					"Tap the **Assigned to** line.",
					"Pick a person. The one who has the job now says **Assigned now**.",
				],
			},
			{
				heading: "From the Customers tab",
				steps: [
					"Open the **Customers** tab and find the customer under **Upcoming**.",
					"Tap **Assign to**.",
					"If they have more than one upcoming job, pick the job first. Then pick the person.",
				],
			},
			{
				heading: "From the team calendar (Crew)",
				steps: [
					"Open the **Calendar** tab and go down to the week, under the month.",
					"Tap **By person**. You see one day at a time, with a column for each person and one for **Unassigned**. Someone with nothing that day shows **No jobs**, so you can see who is free.",
					"Tap the day you want.",
					"Tap **Move** on a job and pick the person. A job nobody has says **Assign**. On a computer you can also drag the job to another person with the mouse.",
					"Moved the wrong one? Tap **Undo** in the message that shows.",
				],
				paragraphs: ["Only the person changes. The day and time stay the same, and a job that is done can't be moved."],
			},
			{
				heading: "Good to know",
				bullets: [
					"The list shows everyone on your team, you included, with their role under their name.",
					"Someone who has not signed in yet shows **Hasn't joined yet** and cannot be picked.",
					"Pick **No one** to take a job back. That works on every plan.",
					"A job nobody has shows **Unassigned**. You can also filter the calendar to unassigned jobs.",
					"An Employee sees only the jobs given to them.",
					"Every change is written to the activity log.",
				],
			},
		],
		related: ["add-people-to-your-team", "let-employees-send-their-own-invoices", "the-customers-tab"],
	},

	{
		slug: "let-employees-send-their-own-invoices",
		title: "Let employees send invoices for their own jobs",
		seoTitle: "Let Employees Send Their Own Invoices | Morium Help",
		description:
			"Make a role with the Invoices box Their own jobs. That person sees and sends invoices only for jobs given to them, and cannot change prices.",
		summary: "A role that sees and sends invoices only for their own jobs.",
		keywords: ["employee", "invoice", "invoices", "role", "custom role", "their own jobs", "permission", "crew"],
		lead:
			"You can let someone invoice the jobs they did, without seeing the rest of your invoices. You do it with a role that has the box **Their own jobs** turned on.",
		sections: [
			{
				heading: "Make the role",
				steps: [
					"Open **Settings**, then **Account**, then **Roles**.",
					"Make a new role and give it a name.",
					"Set **Jobs** to **Only jobs assigned to them**.",
					"Under **Invoices**, check **Their own jobs**.",
					"Tap **Create role**. Then pick that role when you invite someone, or change it on a person already on your team.",
				],
			},
			{
				heading: "What that person can do",
				bullets: [
					"See and send invoices for jobs assigned to them.",
					"They cannot change prices.",
					"They do not see anyone else's invoices.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"The box only works when **Jobs** is set to **Only jobs assigned to them**. Morium tells you this next to the box.",
					"Custom roles are part of the Crew plan.",
					"Give them a job first, so they have something to invoice. See Assign a job to a teammate.",
					"Use **View as this role** to see the app the way they see it. It is only a preview.",
				],
			},
		],
		related: ["add-people-to-your-team", "assign-a-job-to-a-teammate", "send-an-invoice-and-get-paid"],
	},

	{
		slug: "the-customers-tab",
		title: "The Customers tab",
		seoTitle: "The Customers Tab in Morium | Morium Help",
		description:
			"Customers are split into Upcoming and Past. Search by name, see visits and spend, archive a customer, or export a file.",
		summary: "Upcoming and Past customers, search, archive and export.",
		keywords: ["customers", "customer history", "upcoming", "past", "search", "archive", "archived", "export", "lifetime spend", "visits"],
		lead:
			"Everyone who has booked with you shows up here after their first booking. Morium keeps track of repeat visits and how much each customer has spent.",
		sections: [
			{
				heading: "Upcoming and Past",
				paragraphs: [
					"A customer is under **Upcoming** when they still have a booking ahead. Everyone else is under **Past**. Each customer is in only one list. The number next to each name is how many people are in it.",
					"Each list shows 50 customers at a time. Tap **Show 50 more** to see the next 50. Tap the list's name to fold it up.",
				],
			},
			{
				heading: "Find someone",
				paragraphs: ["Type in **Search customers**. The rows you can see filter as you type. If someone is not in the first 50, press Enter. Morium then looks through all of your customers."],
			},
			{
				heading: "What you see for each customer",
				bullets: [
					"How many visits they have had.",
					"Their vehicle.",
					"How much they have spent in total.",
					"A button to **Archive** them.",
					"An **Assign to** button on Upcoming customers. It shows once you have at least one teammate. Until then you see a note on how to add one. See Assign a job to a teammate.",
				],
			},
			{
				heading: "Archive",
				paragraphs: [
					"**Archive** moves someone to **Archived Customers**, at the bottom of the tab. They are not deleted. Their bookings, invoices and revenue stay as they are, and when they book again they come back by themselves.",
				],
			},
			{
				heading: "Export",
				paragraphs: ["The owner sees an **Export Excel** button above the lists. It downloads all of your customers as an Excel file. A small **CSV for other apps** link next to it gives the same information in a plainer file. See [Export your bookings and customers to Excel](/help/export-bookings-and-customers/)."],
			},
			{
				heading: "Bring in or clear your list",
				paragraphs: ["To add many customers or jobs at once, see [Import your customers and jobs](/help/import-customers-and-jobs/). Owners can also erase the whole list: see [Clear your customer list](/help/clear-your-customer-list/)."],
			},
		],
		related: ["add-a-booking-yourself", "assign-a-job-to-a-teammate", "export-bookings-and-customers", "how-customers-found-you", "delete-a-customer-permanently"],
	},

	{
		slug: "booking-and-payment-alerts",
		title: "Booking and payment alerts",
		seoTitle: "Booking and Payment Alerts in Morium | Morium Help",
		description:
			"Choose Email and app, or App only, for alerts about new bookings and paid invoices. It is set for each owner.",
		summary: "Pick how you hear about new bookings and paid invoices.",
		keywords: ["alerts", "notifications", "notice", "new booking", "paid invoice", "email", "app", "phone", "push"],
		lead: "Morium tells you when someone books and when an invoice is paid. You pick how you hear about it.",
		sections: [
			{
				heading: "Where to change it",
				steps: [
					"Open **Settings**, then **Account**.",
					"Find the card **Booking and payment alerts**.",
					"Pick one of the two choices.",
				],
			},
			{
				heading: "The two choices",
				bullets: [
					"**Email and app**: you get an email and a notification on your phone.",
					"**App only**: you get the notification on your phone. We only email you if your phone cannot get it.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"This covers new bookings and paid invoices.",
					"It is each owner's own choice. A co-owner can pick differently.",
					"To get phone notifications, turn them on with the bell at the top of the page, on the phone you want them on.",
					"If no phone is set up yet, the card says so and we keep emailing you.",
				],
			},
		],
		related: ["put-morium-on-your-home-screen", "send-an-invoice-and-get-paid", "where-things-are-in-settings"],
	},

	{
		slug: "export-your-invoices",
		title: "Export your invoices",
		seoTitle: "Export Your Invoices in Morium | Morium Help",
		description:
			"Download an Excel file of your invoices and payments for any date range, with the totals for Invoiced, Paid, Refunded and Still owed.",
		summary: "Download your invoices and payments as a file.",
		keywords: ["export", "invoices", "csv", "totals", "taxes", "records", "download", "spreadsheet", "accountant"],
		lead: "Get a file of your invoices and payments for your own records, like for taxes or your accountant.",
		sections: [
			{
				heading: "Download the file",
				steps: [
					"Open the **Invoices** tab.",
					"Scroll to the bottom and find the card **Export invoices**.",
					"Pick a **Date range**: **This month**, **Last month**, **This year**, **Last year** or **All**.",
					"Tap **Download Excel**. It opens in Excel, Numbers or Google Sheets. A small **CSV for other apps** link next to it gives the same information in a plainer file.",
				],
			},
			{
				heading: "The four totals",
				paragraphs: ["Above the button you see the totals for the range you picked. They come from the same numbers as the file."],
				bullets: [
					"**Invoiced**: what you billed.",
					"**Paid**: what you were paid.",
					"**Refunded**: what you gave back.",
					"**Still owed**: what is not paid yet.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
						"The range is based on the date each invoice was made, not the date it was paid.",
						"You can also print the same summary. Tap **Print summary** next to **Download Excel**. See [Print or save an invoice, receipt or summary](/help/print-invoices-and-receipts/).",
					],
			},
		],
		related: ["send-an-invoice-and-get-paid", "the-customers-tab", "where-things-are-in-settings"],
	},

	{
		slug: "export-bookings-and-customers",
		title: "Export your bookings and customers to Excel",
		seoTitle: "Export Bookings and Customers to Excel | Morium Help",
		description:
			"Owners can download their bookings and their customers as an Excel file. A CSV copy is there too, for other apps.",
		summary: "Download your bookings and customers as an Excel file.",
		keywords: ["export", "excel", "xlsx", "csv", "download", "bookings", "customers", "spreadsheet", "records", "backup"],
		lead:
			"Get your bookings or your customers as an Excel file for your own records. Only owners, including co-owners, see these buttons.",
		sections: [
			{
				heading: "Export your bookings",
				steps: [
					"Open the **Bookings** tab.",
					"Above the list, tap **Download Excel**.",
				],
				paragraphs: [
					"You get one row for every booking. It has the job date and time, the status, the customer's name, phone and email, the vehicle, the service and add-ons, the price, the address, your notes, and when it was booked, completed or cancelled.",
				],
			},
			{
				heading: "Export your customers",
				steps: [
					"Open the **Customers** tab.",
					"Above the lists, tap **Export Excel**.",
				],
				paragraphs: [
					"You get one row for every customer: name, phone, email, how many visits, whether they are a repeat customer, lifetime spend, last visit, last vehicle and how they found you.",
				],
			},
			{
				heading: "The CSV link",
				paragraphs: [
					"Next to each Excel button is a small link called **CSV for other apps**. It is the same information in a plainer file that other programs can read. Most people only need the Excel file.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"The file always has all of your bookings or customers, even when you have thousands. It does not matter what you typed in the search box.",
					"Only owners, including co-owners, can export. Managers and employees do not see the buttons.",
					"Invoices have their own export with a date range. See [Export your invoices](/help/export-your-invoices/).",
				],
			},
		],
		related: ["export-your-invoices", "the-customers-tab", "where-things-are-in-settings"],
	},

	{
		slug: "how-customers-found-you",
		title: "How customers found you",
		seoTitle: "How Customers Found You in Morium | Morium Help",
		description:
			"See which places bring you customers, change the choices on your booking form, and set a customer's source yourself.",
		summary: "See where your customers come from, and change the choices.",
		keywords: ["source", "lead source", "how did you hear about us", "found you", "referral", "google", "instagram", "facebook", "marketing", "overview"],
		lead:
			"Your booking form can ask customers how they heard about you. Morium counts the answers on your Overview so you can see what is working.",
		sections: [
			{
				heading: "See the numbers",
				paragraphs: [
					"On the **Overview**, the card **How customers found you** shows a bar for each source and how many customers picked it. Tap a source to see who is in it. If you can edit customers, you can change who is in it from there.",
					"A line under the bars says how many customers are **not recorded**. Those are people who did not say, or who booked before you started asking. Tap it to see who they are.",
				],
			},
			{
				heading: "Where the answers come from",
				bullets: [
					"The customer picks one on your booking page.",
					"You set it on a customer yourself.",
					"You pick it when you use **Add Booking** or **New invoice**.",
				],
			},
			{
				heading: "Change the choices on your booking form",
				steps: [
					"Open **Settings**, then **Booking form**.",
					"Find **How did you hear about us?**",
					"Rename a choice, add one with **Add a choice**, remove one with **Remove**, or move one up or down with the arrows.",
					"Tap **Save booking form**.",
				],
				paragraphs: [
					"You can have up to 20 choices. A new business starts with a list of common ones, like Google, Referral, Instagram, Facebook, TikTok, Nextdoor and Yard sign. If you do not want to ask this question at all, turn it off in the same section.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"If you rename a choice, the old answers keep counting under the new name.",
					"If you remove a choice, the old answers stay on your Overview. They are listed under **Removed**. Type the same name again to bring it back.",
					"The Excel file of your customers has a column called **How They Found You**.",
				],
			},
		],
		related: ["the-customers-tab", "share-your-booking-link", "export-bookings-and-customers"],
	},

	{
		slug: "emails-and-alerts",
		title: "Choose which emails and alerts Morium sends",
		seoTitle: "Emails and Alerts Settings in Morium | Morium Help",
		description:
			"Turn individual emails to your customers and alerts for your team on or off in Settings, Messages. Some important messages always stay on.",
		summary: "Switch each customer email and team alert on or off.",
		keywords: ["emails", "alerts", "messages", "notifications", "turn off", "switch", "confirmation", "cancelled", "reminder", "settings"],
		lead:
			"Morium sends a few emails to your customers and a few alerts to you and your team. Everything is on until you turn it off. Each one has its own switch.",
		sections: [
			{
				heading: "Where to find it",
				steps: [
					"Open **Settings**, then **Messages**.",
					"Find the card **Emails and alerts**.",
					"Tap a switch to turn that message on or off. It saves right away and shows **Saved**.",
				],
			},
			{
				heading: "Emails to your customers",
				bullets: [
					"**Request received**: right after they send your booking form.",
					"**Booking confirmed**: when a booking is confirmed, by you or automatically.",
					"**Time changed**: when you change the date or time.",
					"**Booking cancelled**: when you cancel their booking.",
					"**Price changed**: when you change a price you already gave them.",
					"**Appointment reminder**: before their appointment.",
					"**Review request**: asks for a Google review after a job is done.",
					"**Rebook reminder**: invites past customers to book again.",
				],
			},
			{
				heading: "Alerts for you and your team",
				bullets: [
					"**Bookings that need you**: one alert a day about unconfirmed bookings whose date has passed.",
					"**Job alerts for employees**: tells an employee when a job is given to them, changed or cancelled.",
					"**Booking form limit**: emails you if your booking form reaches its limit for the day.",
					"**Daily follow-up reminder**: once a day, only when follow-ups are waiting.",
				],
			},
			{
				heading: "What always stays on",
				paragraphs: ["The card also shows a short list called **Always sent**. These have no switch because you need them:"],
				bullets: [
					"Team changes, like someone being added or removed.",
					"Billing and plan notices.",
					"Your free trial welcome.",
					"Card payments ready or turned off.",
					"Your booking page is live.",
					"Sign-in codes, sent only when someone signs in on a new device and your business asks for that check.",
					"An import was undone.",
					"Customers were permanently deleted: when 2 or more are deleted at once, or your whole customer list is cleared.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"If you turn off **Booking confirmed** and your bookings confirm themselves, customers get no confirmation email. Morium shows a warning when you do this.",
					"Turning off **Booking cancelled** means customers are not told when you cancel.",
					"The appointment reminder, review request and rebook reminder switches are the same ones you see on the **Follow-ups** tab. The timing and other choices stay there.",
					"You need access to Settings to change the first group of switches, and access to Follow-ups for the follow-up ones.",
					"To pick how you hear about new bookings and paid invoices yourself, see [Booking and payment alerts](/help/booking-and-payment-alerts/).",
				],
			},
		],
		related: ["booking-and-payment-alerts", "how-follow-ups-work", "where-things-are-in-settings"],
	},

	{
		slug: "sign-emails-as",
		title: "Change the name your emails are signed with",
		seoTitle: "Change the Name on Customer Emails | Morium Help",
		description:
			"Choose the name that goes after Thanks at the end of emails to your customers. Leave it blank to use your business name.",
		summary: "Pick the name at the end of your customer emails.",
		keywords: ["sign off", "signature", "sign emails as", "name", "thanks", "customer emails", "business name"],
		lead:
			"Emails to your customers end with \"Thanks,\" and a name. You can make that name your own, like your first name, instead of your business name.",
		sections: [
			{
				heading: "Change it",
				steps: [
					"Open **Settings**, then **Business**.",
					"Find the card **Customer emails**.",
					"Type a name in **Sign emails as**. It can be up to 60 characters.",
					"Save your settings.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"Leave it blank and Morium signs with your business name.",
					"Your business name stays in the small line at the bottom of each email, no matter what you type here.",
					"It is used on emails Morium sends to your customers for you, like invoice emails, your booking link email and follow-ups.",
				],
			},
		],
		related: ["emails-and-alerts", "where-things-are-in-settings", "send-an-invoice-and-get-paid"],
	},

	{
		slug: "invoice-numbers",
		title: "Invoice numbers",
		seoTitle: "Invoice Numbers in Morium | Morium Help",
		description:
			"Every new invoice gets its own number, like INV-0001. The numbers count up for your business, and they never repeat or change.",
		summary: "How invoices are numbered, and where the number shows up.",
		keywords: ["invoice number", "inv", "number", "numbering", "invoice #", "records", "accountant", "taxes"],
		lead:
			"Every invoice in Morium gets its own number, like INV-0001. The next one is INV-0002, and so on. The count is just for your business.",
		sections: [
			{
				heading: "How it works",
				bullets: [
					"Morium gives the number the moment you save the invoice. You do not type it.",
					"Each business has its own count. Your first invoice is INV-0001, even if other businesses have made thousands.",
					"A number never changes and is never used twice. If you delete an invoice, its number is not handed out again.",
					"After INV-9999 comes INV-10000. The number just gets longer.",
				],
			},
			{
				heading: "Where you see it",
				bullets: [
					"On each invoice in the **Invoices** tab.",
					"In the subject and message of the invoice email, like \"Invoice INV-0001 from your business name\".",
					"On printed invoices and receipts.",
					"On the card payment page, in the payment description.",
					"In your invoices Excel file, in the **Invoice #** column.",
				],
			},
			{
				heading: "Older invoices",
				paragraphs: [
					"Invoices you made before numbers started were numbered once, oldest first. Invoice emails and card payments that were already sent stay as they were, with no number. Only new ones carry the number.",
				],
			},
		],
		related: ["send-an-invoice-and-get-paid", "export-your-invoices", "print-invoices-and-receipts"],
	},

	{
		slug: "new-device-code",
		title: "The new-device code",
		seoTitle: "The New-Device Sign-In Code in Morium | Morium Help",
		description:
			"Owners can ask everyone to enter a 6-digit emailed code the first time they sign in on a new device. The device is remembered for 30 days.",
		summary: "An emailed code when someone signs in on a new device.",
		keywords: ["code", "new device", "sign in", "login", "security", "email code", "6 digit", "remembered", "two step", "verification"],
		lead:
			"When this is on, Morium emails a 6-digit code the first time someone signs in on a new device. It keeps your business safer if a password gets out.",
		sections: [
			{
				heading: "Turn it on or off (owners)",
				steps: [
					"Open **Settings**, then **Account**.",
					"Find the card **Sign-in security**.",
					"Tap the switch next to **Ask for an emailed code when someone signs in on a new device**.",
				],
				paragraphs: ["It applies to everyone on your team. Everyone else can see whether it is on, but only owners change it."],
			},
			{
				heading: "What it looks like when you sign in",
				steps: [
					"You sign in with your email and password as usual, on a device Morium has not seen.",
					"Morium emails a 6-digit code to the address you sign in with.",
					"Type the code in. The code works for 10 minutes and for 5 tries.",
				],
			},
			{
				heading: "Good to know",
				bullets: [
					"Each device is remembered for 30 days, so you are not asked every time.",
					"This covers the Morium website, including when it's saved to a phone's home screen.",
					"If a code runs out or you need another, ask for a new one on the same page. After a few codes in a short time, you are asked to wait a few minutes.",
					"**End all my sessions**, on the same card, signs you out everywhere, this device too, and forgets your remembered devices.",
					"If you would rather use a code from an app, see [The authenticator app](/help/authenticator-app/).",
				],
			},
			{
				heading: "Make a teammate sign in fresh (owners)",
				paragraphs: [
					"In **Settings**, **Account**, under **Team**, an owner can tap **Security** on a teammate's row, then **Forget devices**. They are asked for a code again the next time they sign in on each device. This shows only while the new-device code is on.",
				],
			},
		],
		related: ["authenticator-app", "add-people-to-your-team", "where-things-are-in-settings"],
	},

	{
		slug: "authenticator-app",
		title: "The authenticator app",
		seoTitle: "Use an Authenticator App to Sign In | Morium Help",
		description:
			"Use a code from an authenticator app on your phone, instead of an emailed code, to confirm a new device. Set it up in Settings, Account.",
		summary: "Use an app on your phone for your sign-in code.",
		keywords: ["authenticator", "app", "google authenticator", "1password", "authy", "code", "qr", "security", "two step", "2fa", "sign in"],
		lead:
			"An authenticator app shows a new 6-digit code every 30 seconds. You can use it to confirm a new device, instead of waiting for an email. It is optional.",
		sections: [
			{
				heading: "Set it up",
				steps: [
					"Open **Settings**, then **Account**.",
					"On the card **Sign-in security**, tap **Set up authenticator app**.",
					"Open an authenticator app on your phone, like Google Authenticator, 1Password or Authy.",
					"Scan the picture on the page. If you cannot scan it, type the key under the picture. The **Copy** button copies it for you.",
					"Type the 6 digits your app shows, then tap **Turn on authenticator app**.",
				],
			},
			{
				heading: "After it is on",
				paragraphs: [
					"When you sign in on a new device, Morium asks for the code from your app instead of emailing one. The button on the Sign-in security card now says **Authenticator app: On**.",
					"If your owner has not turned on the new-device code, Morium tells you so. It will only ask for your code once they do.",
				],
			},
			{
				heading: "Turn it off",
				steps: [
					"Tap **Authenticator app: On** on the Sign-in security card.",
					"Type the 6-digit code your app shows now.",
					"Tap **Turn off authenticator app**.",
				],
			},
			{
				heading: "Lost your phone?",
				bullets: [
					"On the same page, tap **Email me a code instead**. Morium emails a code to your sign-in address. Enter it and tap **Turn off with this code**. You can set up a new app after that.",
					"Owners can also help a teammate. In **Settings**, **Account**, under **Team**, tap **Security** on their row, then **Remove their authenticator**. They are asked for an emailed code again and can set up a new app.",
				],
			},
		],
		related: ["new-device-code", "add-people-to-your-team", "where-things-are-in-settings"],
	},

	{
		slug: "add-back-a-removed-teammate",
		title: "Add back a teammate you removed",
		seoTitle: "Add Back a Removed Teammate in Morium | Morium Help",
		description:
			"Use the same invite form. Someone who was removed keeps their old login, so they sign in with their usual email and password.",
		summary: "Bring a removed person back to your team.",
		keywords: ["remove", "removed", "re-add", "add back", "team", "teammate", "employee", "invite", "returning"],
		lead:
			"If you removed someone and want them back, you add them the same way you added them the first time. They do not need a new password.",
		sections: [
			{
				heading: "Add them back",
				steps: [
					"Open **Settings**, then **Account**, then **Team**.",
					"Enter their **Name**, **Email** and **Role**. Use the same email as before.",
					"Tap **Send Invite**.",
				],
			},
			{
				heading: "What they get",
				paragraphs: [
					"They already have a login, so there is no set-password link. They get an email saying they were added. They sign in with their usual email and password.",
				],
			},
			{
				heading: "If it does not work",
				bullets: [
					"**That person is already on your team.** They were never removed, or they are in the list already.",
					"**That email is already on another Morium business.** One email can be on one business at a time. They need to be removed from that one first, or leave it themselves (see [Leave a business](/help/leave-a-business/)).",
					"They count toward your team size, like anyone else. Your plan sets how many people you can have.",
				],
			},
		],
		related: ["add-people-to-your-team", "assign-a-job-to-a-teammate", "where-things-are-in-settings"],
	},

	{
		slug: "get-started-list",
			title: "The Get started list",
			seoTitle: "The Get Started List in Morium | Morium Help",
			description:
				"A short list on your Overview with three steps: share your booking link, connect Stripe, and get your first booking request.",
			summary: "Three steps on your Overview to get set up.",
			keywords: ["get started", "checklist", "first steps", "overview", "setup", "progress", "new", "stripe", "booking link"],
			lead:
				"The Overview has a card called **Get started**. It shows three steps and how many you have done, like 1 of 3 done.",
			sections: [
				{
					heading: "The three steps",
					steps: [
						"**Share your booking link.** This is done once you copy, text or email your link. Tap **Copy link** to do it.",
						"**Connect Stripe to take card payments.** This is done when card payments are on. Tap **Connect Stripe** to set it up.",
						"**Get your first booking request.** This is done when a customer sends a request through your link, your website or the booking form. When it is done, tap **Open it** to see it.",
					],
				},
				{
					heading: "What counts as a booking request",
					paragraphs: [
						"A booking you type in yourself does not count. A test from you or a teammate does not count either. It has to be a real customer.",
					],
				},
				{
					heading: "Good to know",
					bullets: [
						"Only owners and co-owners see the list.",
						"Tap **Hide this** to hide it. Tap **Show the Get started list again** to bring it back.",
						"The list goes away by itself when all three steps are done.",
					],
				},
			],
			related: ["your-first-10-minutes", "share-your-booking-link", "send-an-invoice-and-get-paid"],
		},

		{
			slug: "leave-a-business",
			title: "Leave a business",
			seoTitle: "Leave a Business in Morium | Morium Help",
			description:
				"Anyone on a team can leave the business from Settings, Account. You lose access right away, and your login stays so you can be invited again.",
			summary: "Step away from a team yourself.",
			keywords: ["leave", "quit", "remove myself", "team", "employee", "access", "account", "invited again"],
			lead: "If you are on someone's team and you want out, you can leave it yourself. You do not need to ask the owner. If you are an Employee, open your Jobs page and tap Leave this business. If you are an owner or Manager, go to Settings, then Account, at the bottom.",
			sections: [
				{
					heading: "If you are an owner or Manager",
					steps: [
						"Open **Settings**, then **Account**.",
						"Find the card **Leave this business**.",
						"Check **I understand I will lose access to** your business name.",
						"Tap **Leave this business**.",
					],
				},
				{
					heading: "If you are an Employee",
						steps: [
							"Open your **Jobs** page. Employees do not have Settings.",
							"Tap the card **Leave this business** to open it.",
							"Check the box that says you understand you will lose access.",
							"Tap **Leave this business**.",
						],
					},
					{
						heading: "What happens",
					bullets: [
						"You lose access to the business right away.",
						"Your jobs are given back to the business.",
						"Your login stays, so the business can invite you again later with the same email.",
					],
				},
				{
					heading: "If you are the only owner",
					paragraphs: [
						"You see this instead: You are the only owner. Make someone else an owner first (Crew plan), or delete the business.",
					],
				},
			],
			related: ["add-back-a-removed-teammate", "add-people-to-your-team", "where-things-are-in-settings"],
		},

		{
			slug: "print-invoices-and-receipts",
			title: "Print or save an invoice, receipt or summary",
			seoTitle: "Print or Save an Invoice or Receipt in Morium | Morium Help",
			description:
				"Print or save as a PDF any sent or paid invoice, or a summary of a date range. A paid invoice prints as a Receipt.",
			summary: "Print or save a PDF of an invoice, a receipt, or a summary.",
			keywords: ["print", "pdf", "save", "receipt", "invoice", "summary", "records", "taxes", "accountant"],
			lead: "Get a clean page of an invoice, a receipt or a summary for your own files.",
			sections: [
				{
					heading: "One invoice",
					steps: [
						"Open the **Invoices** tab.",
						"On a sent or paid invoice, tap **Print or save as PDF**.",
						"A paid invoice is titled **Receipt**. An invoice that is not paid yet is titled **Invoice**.",
					],
									},
				{
					heading: "A summary of a date range",
					steps: [
						"Open the **Invoices** tab, scroll to the bottom and find the card **Export invoices**.",
						"Pick a **Date range**.",
						"Tap **Print summary**. It shows the same rows and totals as the Excel file.",
					],
				},
				{
					heading: "Save a file instead of printing",
					paragraphs: ["In the print window, choose **Save as PDF** as the printer. That keeps a file instead of a paper copy."],
				},
				{
					heading: "Good to know",
					bullets: [
						"Employees whose role has Invoices set to **Their own jobs** can print their own invoices from their Jobs page.",
						"Drafts do not have the print button. Send the invoice first.",
						"Pay links, Stripe ids, and the customer's email and phone number do not show on the printed page.",
					],
				},
			],
			related: ["export-your-invoices", "send-an-invoice-and-get-paid", "let-employees-send-their-own-invoices"],
		},

		{
			slug: "getting-help",
		title: "Getting help",
		seoTitle: "Getting Help with Morium | Morium Help",
		description:
			"How to email us, what to check when a customer did not get an email, where a missing booking is, and what to do if you forgot your password.",
		summary: "Email us, plus quick fixes for the most common questions.",
		keywords: ["help", "support", "contact", "email", "problem", "missing", "password", "forgot", "not received", "spam"],
		lead:
			"Email us and tell us what you were trying to do and what you saw. A screenshot helps. Below are quick fixes for the questions we hear most.",
		sections: [
			{
				heading: "Email us",
				paragraphs: ["Write to **support@morium.one**. Tell us what you were trying to do and what you saw. A screenshot helps."],
			},
			{
				heading: "A customer says they did not get an email",
				steps: [
					"Ask them to check spam and junk.",
					"Check the email address you have for them: open the customer in **Customers** and look for a typo.",
					"Customers who unsubscribed never get follow-ups. That is the law and cannot be turned off.",
					"Review requests and rebook reminders are held until you have a mailing address (Settings, Business) and, for review requests, a Google review link.",
				],
			},
			{
				heading: "I do not see a booking someone made",
				paragraphs: [
					"Open **Bookings**. New requests are at the top under **Needs your OK**, and every booking is in the list called **All bookings**. Your customer should have received a request received email. If not, ask them to try again and to check the address.",
				],
			},
			{
				heading: "I forgot my password",
				paragraphs: ["On the login page tap the forgot password link and follow the email."],
			},
		],
		related: ["your-first-10-minutes", "google-review-requests", "add-people-to-your-team"],
	},
];
