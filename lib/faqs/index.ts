// Ten questions for every page. Answers only state things that are true today:
// terms come from lib/terms.ts, history from lib/data.ts. Review them; they are promises under your name.

import { PLACES, placeHref } from "../places";
import { SITE } from "../site";
import { TERMS } from "../terms";
import type { Faq } from "./types";

const q = (question: string, answer: string): Faq => ({ q: question, a: answer });

const bookingAnswer = SITE.bookingUrl
  ? "Press Book a time and pick a free slot. You can also call or send a message."
  : "Press Request a time, say when suits you and send it by WhatsApp or email. You can also call.";

const callTimeAnswer = SITE.callHours
  ? `Call hours are ${SITE.callHours}. Outside them, send a message with a time that suits you.`
  : "Send a message with a time that suits you and we'll confirm it, so the call doesn't catch either of us busy.";

export const FAQS: Record<string, Faq[]> = {
  "/": [
    q("Who will actually do my project?", "I do. You speak to the person who designs, builds and writes, so nothing gets lost between a sales team and a developer."),
    q("What can I hire you for?", "Websites, SaaS applications, source-backed blog writing, AI features and SEO management. Take one, or combine them into a single quote."),
    q("How is my quote put together?", `${TERMS.quote} The first step is a short conversation or a note from the Say hello page.`),
    q("How do payments work?", `${TERMS.payment} Both amounts are written into your quote before anything starts.`),
    q("Can you manage SEO for a website that already exists?", "Yes. I can audit it once or manage it on an ongoing basis, including technical fixes, content, Search Console and your Google Business Profile."),
    q("Do I own the website when it's finished?", TERMS.ownership),
    q("How will I know the work is moving?", TERMS.updates),
    q("Do you work with clients outside India?", "Yes. I work with clients anywhere, over video calls, email and WhatsApp, with a live preview link every week."),
    q("How long have you been freelancing?", "More than a year, alongside my work as an engineer at Atlass Partners."),
    q("What is the first step to hire you?", "Send a short note from the Say hello page or book a free first call. After we talk, you get a written quote with the scope, timeline and delivery date."),
  ],

  "/about": [
    q("Who is Samridhi Chakravarty?", "That's me: a freelance web developer and SEO manager based in India, working with clients anywhere, and an AI Product & Support Engineer at Atlass Partners."),
    q("How is your name spelt?", "Samridhi Chakravarty, or Sam for short. People also write it Samriddhi, Chakraborty, Chakrabarty, Chakravarthy or Chakravarti."),
    q("Where are you based?", "In India. I work with clients remotely, wherever they are."),
    q("What are you studying?", "A B.Tech in Computer Science Engineering, specialising in AI and Data Science, at Poornima University (2023 to 2027)."),
    q("Will your studies or job affect my deadline?", "I freelance alongside my role at Atlass Partners and my degree, so we agree a realistic timeline in your quote before you commit."),
    q("Are you a developer or a marketer?", "Both sides of it. I build websites and apps, and I manage SEO and write sourced content, so the person spotting an SEO problem can also fix the code."),
    q("What kind of clients suit you?", "Founders and businesses who want to talk straight to the person doing the work, see progress every week and own what they pay for."),
    q("What makes your way of working different?", "Written quotes, a live preview every week, blog claims linked to their sources and full ownership for you after final payment."),
    q("Can you explain technical choices in plain language?", "That is part of the job. At Atlass Partners I have turned client requirements into technical plans, and I write your quote and weekly notes in plain words."),
    q("How can I check your background?", "My LinkedIn and GitHub are linked at the bottom of every page, and the experience and résumé pages list each role."),
  ],

  "/experience": [
    q("How much experience do you have?", "More than a year of freelancing, Atlass Partners since May 2026 (trainee Forward Deployment Engineer, then AI Product & Support Engineer from August 2026), and internships at ScaleneWorks and HRanker."),
    q("Where do you work at the moment?", "At Atlass Partners, and on my own freelance projects."),
    q("Have you done this kind of work commercially?", "Yes. At Atlass Partners I have worked with clients on requirements, built features and kept company websites running, and I've taken freelance projects for more than a year."),
    q("Do you have experience talking to clients?", "Yes. Understanding client requirements and giving technical support were part of my Forward Deployment Engineer traineeship."),
    q("Have you maintained websites after launch?", "Yes. Maintaining and improving company websites, their interface, content and functionality, was part of my traineeship at Atlass Partners."),
    q("Do you have database experience?", "Yes. I integrated MySQL databases during my internship, and I work with MongoDB, MySQL and Supabase."),
    q("Have you built anything with AI?", "Yes. Building AI-powered features is part of my role as an AI Product & Support Engineer."),
    q("Can you show me work you have done?", "No. Project and client work is confidential, so none of it is published. On a call I can explain the kind of work and how I handled it."),
    q("Is there a one-page summary of your experience?", "Yes. The résumé page has it all and prints or saves as a PDF."),
    q("How does your day job help your freelance clients?", "Working between clients and product teams taught me to turn a vague request into a clear plan, which is exactly what your quote is."),
  ],

  "/services": [
    q("Can I combine several services?", "Yes. For example, a website, its SEO and monthly articles can all go into one quote."),
    q("Which service do I need?", "If something needs building, start with Websites or SaaS applications. If you have a site nobody finds, start with SEO management. Not sure? The free first call sorts it out."),
    q("Do you offer fixed packages?", "No. Every project gets a written quote based on what you need."),
    q("What is included in a written quote?", "The scope, timeline and delivery date, plus the free bug-fix period agreed for your project."),
    q("Can the scope change during a project?", "Yes. We discuss the change first and write down any effect on the quote or date before I do it."),
    q("What if I only need a few fixes?", "Small fixes are welcome. Describe them in a note from the Say hello page and I'll quote them."),
    q("Do you provide hosting?", "I set up deployment for you. Hosting and domain accounts are best kept in your name, so they stay yours."),
    q("What happens if something breaks after launch?", `${TERMS.bugfix} Report it and I'll fix whatever is covered.`),
    q("Will you sign a non-disclosure agreement?", TERMS.nda),
    q("How soon can you start?", "That depends on current work. Tell me your timing and I'll confirm whether I can meet it."),
  ],

  "/services#websites": [
    q("What do you build websites with?", "Next.js and React, with pages prerendered so they load quickly."),
    q("Will my website work well on phones?", "Yes. Layouts are designed for phones first."),
    q("Can I update the content myself?", "If you want to, I add simple content editing and show you how to use it at handover."),
    q("Is SEO included with a website?", "The basics are: titles, descriptions, a sitemap and structured data. Ongoing SEO is a separate service."),
    q("Can you redesign my current website?", "Yes. We keep what works, replace what doesn't and plan redirects so old links keep working."),
    q("How long does a website take to build?", "It depends on the number of pages, the features and how quickly content is ready. Your quote includes a delivery date."),
    q("Do I need to write the website text myself?", "You can send your own, or I can write it with you. Add writing to your quote if you'd like that."),
    q("Can you add online booking or enquiry forms?", "Yes. Enquiry, contact and booking sections can be part of the build."),
    q("Who registers the domain name?", "Ideally you do, in your name. I help you choose and connect it, and it stays yours."),
    q("Will my website be accessible?", "I build with readable contrast, keyboard access and clear headings in mind. If you need a formal WCAG audit, say so and we'll scope it."),
  ],

  "/services#saas": [
    q("What is a SaaS application?", "Software people use in the browser, usually with accounts, dashboards and saved data."),
    q("Can you build just a first version of my idea?", "Yes. We pick the smallest set of features that proves the idea, ship that and add more after real feedback."),
    q("Which database will my app use?", "MongoDB, MySQL or Supabase, depending on your data and what you already use."),
    q("Can users have different permission levels?", "Yes. Login and role-based access are standard parts of the SaaS work I take on."),
    q("Can you add payments to my app?", "Payments aren't on my standard list. Tell me which provider you want and I'll say honestly whether it's something I can do well."),
    q("Do you build admin dashboards?", "Yes, for managing leads, content or day-to-day operations."),
    q("How do you keep a web app secure?", "Permission checks on the server, protected admin sign-in and secrets kept out of the browser. The OWASP article explains the main risks."),
    q("Can my app send automatic emails?", "Yes. I've used Resend for automated email workflows."),
    q("Can people upload files in my app?", "Yes, uploads can be added, for example using Cloudinary."),
    q("Do I get handover notes at the end?", "Yes. Deployment comes with handover notes so you or another developer can maintain it."),
  ],

  "/services#blog-writing": [
    q("What does source-backed writing mean?", "Each factual claim links to a source you can open, such as official documentation, and the article lists its sources at the end."),
    q("What if there is no reliable source for a point?", "It is left out, or clearly marked as an opinion, mine or yours."),
    q("Can you write about my industry?", "If the topic can be researched from reliable sources, yes. Send me your audience and topics and I'll tell you honestly."),
    q("How many revisions are included?", "Revisions are agreed in your quote, so you know before we start."),
    q("Who owns the articles you write for me?", "You do, after the final payment."),
    q("Do you use AI tools when writing client articles?", "AI tools can help with drafting. What makes an article trustworthy is that every claim is tied to a real source and you approve it before it goes out."),
    q("Will you publish the article on my site?", "Yes, if you want. Say so in your note and it goes into your quote."),
    q("Can you write articles every month?", "Yes. Monthly articles are an ongoing option."),
    q("Who chooses the topics?", "We choose together. A topic and search-intent plan comes first, then the writing."),
    q("Will blog posts bring me customers?", "They can help people find and trust you, but no one can promise traffic or sales. Search Console shows how each article performs."),
  ],

  "/services#ai-integration": [
    q("What AI features can you add to my website?", "A chat assistant, a content drafting tool or workflow automation, connected through a hosted model API."),
    q("Where are my AI API keys stored?", "On the server, never in the browser."),
    q("What happens if the AI service is down?", "The feature is built with a fallback, so the rest of your site keeps working."),
    q("Can a chatbot answer from my own content?", "It can be set up to answer from your help pages or documents, with its limits stated clearly to visitors."),
    q("Will customers know they're talking to AI?", "I recommend saying so plainly and giving people an easy way to reach a person."),
    q("Can you limit how much the AI is used?", "Yes. Input limits, usage caps and alerts keep it under control."),
    q("Which AI provider will you use?", "We pick the one that fits your task, your data and how you want to run it."),
    q("Can you automate repetitive office tasks?", "Often, yes. Describe the task step by step and I'll say whether automation, AI or neither is worth it."),
    q("Will the AI make mistakes?", "Sometimes. That is why drafts are reviewed before publishing and risky actions need a person's approval."),
    q("Is there a small way to try AI?", "Yes. One focused feature is a sensible first step, with no rebuild."),
  ],

  "/services#seo-management": [
    q("Can I hire you just for SEO, without a new website?", "Yes. SEO management works on your existing site, whether or not I built it."),
    q("What does your SEO management include?", "A technical audit, on-page fixes, content written from sources, Search Console setup, your Google Business Profile and regular reports."),
    q("Can you guarantee a first position on Google?", "No, and Google itself says no one can guarantee a number one ranking. I promise the work and honest reporting."),
    q("How long before SEO shows results?", "Usually weeks to months. Technical fixes can be picked up sooner; content and reputation take longer."),
    q("Should I choose a one-off audit or ongoing management?", "An audit suits you if you have a developer to act on it. Ongoing management suits you if you want the fixes, content and monitoring done for you."),
    q("What will your SEO reports show?", "What was changed, what moved in Search Console and what I plan to do next."),
    q("What access do you need to my accounts?", "A user invite to Search Console, your Business Profile and, if needed, your website. You never share your password and can remove access at any time."),
    q("Do you buy backlinks?", "No. Link schemes can get a site penalised. Links should be earned with good content and real relationships."),
    q("Can you help my business show up nearby?", "Yes, by improving your Business Profile, your site and how you collect reviews. How far a searcher is from you is outside anyone's control."),
    q("Can SEO help me appear in Google's AI answers?", "Google says no special tricks are needed: an indexed, useful page that can show a snippet is the starting point, and good SEO covers that."),
  ],

  "/work": [
    q("Do you name the clients you've worked with?", "No. Client names and their projects stay private. Ask on a call and I can explain the kind of work and how I handled it."),
    q("Why is there no portfolio of projects here?", "The work is confidential, so it isn't published. The services page shows what you get from each kind of work."),
    q("Do you take on small projects?", "Yes. A single landing page, one article or a one-off SEO audit are all fine starting points."),
    q("Can you join a project that has already started?", "Tell me where it stands. I'll look at what exists and say honestly whether to continue it or rebuild parts."),
    q("Will you work with my existing designer or team?", "I can. We agree who does what before starting, and everyone sees the same weekly previews."),
    q("Do you offer ongoing work after a project?", "Yes. SEO management and monthly articles are ongoing services, and other changes can be quoted as they come up."),
    q("How do you keep my information confidential?", "I'll sign an NDA if you ask, and I only ask for the access the work needs."),
    q("Can I start with a small first task?", "Yes. Every project gets its own written quote, so a small, clearly defined first task is an easy way to see how we work together."),
    q("Why hire a freelancer instead of an agency?", "You talk straight to the person building it, with no account managers in between, and you see the work every week. An agency makes sense when you need many people at once."),
    q("Do you pass work on to other people?", "No. If a project ever needed another person, I would tell you and ask first."),
  ],

  "/blog": [
    q("How do you research these articles?", "By reading primary sources such as official documentation first, then writing only what they support, with a numbered link beside each fact."),
    q("Were AI tools used to write these articles?", "Yes, for drafting. Each factual point is tied to a listed source that you can open and check."),
    q("How can I tell how current an article is?", "Each one shows its publish date and the date its sources were read."),
    q("What if I find a mistake in an article?", "Tell me through the contact page and I'll check it against the source and fix it."),
    q("Why cite sources at all?", "So you don't have to take my word for it, and so you can go deeper when a point matters to you."),
    q("Which topics does this blog cover?", "SEO, local search, speed, accessibility, security, privacy, AI and web development."),
    q("Can I republish one of your articles?", "Please link to it instead of copying it, and ask me if you need something else."),
    q("Is there an RSS feed?", "Yes, at /blog/feed.xml."),
    q("Can you write for my company blog?", "Yes. See the source-backed blogs service or ask for a quote."),
    q("Are the privacy and security articles professional advice?", "No. They are general information. Check the sources, or ask a qualified professional about your case."),
  ],

  "/contact": [
    q("Is getting a quote free?", `Yes. Asking costs nothing. ${TERMS.firstCall}`),
    q("Do I have to write a long message?", "No. A short one is already written. Add your name, and change the words only if you want to."),
    q("How do I book the free call?", bookingAnswer),
    q("Should I email or message you?", "WhatsApp suits quick questions. Email is best for details, files and longer briefs."),
    q("When is a good time to call?", callTimeAnswer),
    q("What happens to the details I type in the form?", "They are only sent when you press send. The note is emailed to me through Resend, an email service, or opens in your own email or WhatsApp. This site keeps no copy."),
    q("Will I get a copy of my note?", "Usually, yes: an email with my reply and your own words, with links and long numbers left out. Either way your note reaches me and I reply myself. If your own email app sends it, the copy is in your Sent folder."),
    q("Am I committed once I ask for a quote?", "No. Nothing starts until you agree to the written quote, and half is paid to start after that."),
    q("Can recruiters contact you?", "You're welcome to get in touch by email or LinkedIn and say what the role is."),
    q("Do you work with clients in other time zones?", "Remote work is fine. We agree call times that suit both of us."),
  ],

  "/skills": [
    q("Which technologies do you work with most?", "React and Next.js on the front end and Node.js on the back end, with MongoDB, MySQL or Supabase for data."),
    q("Do you use TypeScript?", "Yes. It is one of the languages I build with, alongside JavaScript."),
    q("Can you work with Python?", "Python is one of the languages I know. Tell me what it's for and I'll say if I'm the right fit."),
    q("Do you design as well as code?", "I design layouts and build them. For logos and brand identity, ask first and I'll tell you if you'd be better served by a specialist."),
    q("What SEO tools do you use?", "Google Search Console and Google Business Profile, plus speed checks such as PageSpeed Insights."),
    q("Do you use Git?", "Yes. Git and GitHub are part of my everyday toolkit."),
    q("Can you build live chat or live updates?", "Yes, with Socket.IO, which keeps a connection open between the browser and the server."),
    q("Do you build REST APIs?", "Yes, with Node.js, including sign-in using JWT."),
    q("What if my project needs a tool you haven't used?", "Learning fast is one of my strengths. If your project needs something new to me, I'll say so up front."),
    q("What does AI API integration mean?", "Connecting your product to an AI service through its API, so features like chat or drafting work inside your own app."),
  ],

  "/process": [
    q("What happens on the first call?", "We talk through what you need and who it's for. It's free and there's no obligation to continue."),
    q("What do I need to approve before work begins?", "The written quote. Work starts only after you agree to it and pay the first half."),
    q("Where do I see the weekly preview?", "At a live preview link that updates as I build, with a short note about what changed."),
    q("Can I give feedback during the build?", "Yes, on every weekly preview, while changes are still easy."),
    q("What do you need from me while you build?", "One person who can answer questions and approve previews, plus your text, images and any access needed."),
    q("When do I pay the second half?", "At delivery, when the site is live and handed over."),
    q("What happens at handover?", "We go live, I walk you through everything, and after final payment the code, domain and content are yours."),
    q("What if I'm not happy with a preview?", "Say so right then. We adjust within the agreed scope, and anything beyond it is quoted first."),
    q("What if the timeline slips?", "You'll hear from me as soon as I see it coming, with a new date and the reason."),
    q("Can a project be paused?", "Tell me early if you need to pause. We note what's finished and agree how to restart."),
  ],

  "/resume": [
    q("Can I download your résumé?", "Yes. Press Print or save as PDF at the top of the résumé page."),
    q("How do I call you?", "My number is at the foot of every page, and the contact page has a Call button."),
    q("Is this résumé up to date?", "It is built from the same information as the experience pages, so they always match."),
    q("Have you finished your degree?", "Not yet. I'm studying B.Tech CSE (AI and Data Science) and expect to finish in 2027."),
    q("Which tools appear on your résumé?", "React, Next.js, Node.js, TypeScript, Python, MongoDB, MySQL, Supabase and Git among them, grouped by area."),
    q("Why are no projects listed on your résumé?", "Project and client work is confidential. The résumé lists roles, duties, skills and education."),
    q("What is your current job title?", "AI Product & Support Engineer at Atlass Partners, alongside freelance work."),
    q("Can you send a tailored résumé?", "Email me what you need it for and I'll tailor it."),
    q("Do you have a LinkedIn profile?", "Yes, it's linked near the top of the résumé."),
    q("Do you hold any certifications?", "None are listed here. If one matters for your project, ask me."),
  ],

  "/privacy": [
    q("Does this site use cookies?", "It sets no advertising or analytics cookies, and Microsoft Clarity is set to run without them. The booking calendar, which loads only when you ask for it, is Cal.com's and may set its own."),
    q("Is there any analytics or tracking?", "Yes. Microsoft Clarity records clicks, scrolling and replays of visits, without cookies. What you type into fields is hidden from it."),
    q("Does this site store my name or project details?", "No. A note you send is emailed to me through Resend or from your own app, and the site keeps no copy of it."),
    q("What data does the hosting company collect?", "Vercel processes technical request data, such as your IP address, to serve pages and keep them secure."),
    q("Can I opt out of the visit recordings?", "Yes. Switch on Global Privacy Control or Do Not Track in your browser, or block clarity.ms with a content blocker. The rest of the site works the same."),
    q("What happens when I tap WhatsApp?", "WhatsApp opens with a message written for you. Its own privacy terms apply once you use it."),
    q("What happens when I book a time?", "A Cal.com calendar opens. Cal.com handles the name, email and time you enter under its own privacy terms."),
    q("What does the site remember on my device?", "Your sticker book, your display switches, whether you closed the cookie note and whether the post box has said hello, kept in your browser's local storage. Clearing site data removes them."),
    q("How can I ask you to delete my messages?", "Email me and ask. I'll delete what you sent unless the law requires me to keep it."),
    q("Do you sell or share personal data?", "I don't sell it. Visit recordings go to Microsoft through Clarity, and Microsoft may use that data for advertising, as its privacy statement explains."),
  ],

  "/cities": [
    q("Do you travel to these cities?", "No. I work from India and meet clients online. Each city page describes how that works from there."),
    q("What if my city isn't listed?", "It doesn't matter. I work with clients anywhere there's internet; these are simply the places with their own pages."),
    q("How do you handle different time zones?", "We pick a time inside your day. Each city page shows the current gap with India."),
    q("Which language do you work in?", "English. For other languages you provide or approve the wording, and I set the pages up properly."),
    q("Do local privacy rules change my website?", "They can. Each city page links the sources I read, and your adviser confirms what applies to you."),
    q("Can you help my business appear in local searches?", "Yes, with a complete Business Profile, accurate details, useful pages and real reviews. Nobody can promise a position."),
    q("Do I need a developer near me?", "For most websites, no. Clear communication, fast pages and owning your site matter more."),
    q("How do we agree the work from a distance?", "A free call, then a written quote you can read at your own pace."),
    q("Can one website serve branches in several cities?", "Yes. One site with a page for each real branch usually works well."),
    q("How will I see progress from far away?", "A live preview link every week, with a short note on what changed."),
  ],
};

for (const place of PLACES) FAQS[placeHref(place)] = place.faqs;

export const faqsFor = (route: string): Faq[] => {
  const faqs = FAQS[route];
  if (!faqs) throw new Error(`No FAQs written for ${route}`);
  return faqs;
};
