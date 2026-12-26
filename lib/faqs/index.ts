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
    q("How is my quote put together?", `${TERMS.quote} The first step is a short conversation or the quote builder.`),
    q("How do payments work?", `${TERMS.payment} Both amounts are written into your quote before anything starts.`),
    q("Can you manage SEO for a website that already exists?", "Yes. I can audit it once or manage it on an ongoing basis, including technical fixes, content, Search Console and your Google Business Profile."),
    q("Do I own the website when it's finished?", TERMS.ownership),
    q("How will I know the work is moving?", TERMS.updates),
    q("Do you work with clients outside India?", "Yes. I work with clients anywhere, over video calls, email and WhatsApp, with a live preview link every week."),
    q("How long have you been freelancing?", "More than a year, alongside my work as an engineer at Atlass Partners."),
    q("What is the first step to hire you?", "Send your brief from the quote section or book a free first call. After we talk, you get a written quote with the scope, timeline and delivery date."),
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
    q("Do you have database experience?", "Yes. I integrated MySQL databases during my internship and have built with MongoDB and Supabase in my own projects."),
    q("Have you built anything with AI?", "Yes. I build AI features as an AI Product & Support Engineer, and my enterprise platform project uses an AI model to help draft blog content."),
    q("Can you show me work you did for an employer?", "That work belongs to the employer, so I don't publish it. The work page shows my own projects."),
    q("Is there a one-page summary of your experience?", "Yes. The résumé page has it all and prints or saves as a PDF."),
    q("How does your day job help your freelance clients?", "Working between clients and product teams taught me to turn a vague request into a clear plan, which is exactly what your quote is."),
  ],

  "/experience/freelance": [
    q("Do you name the clients you've worked with?", "No. I keep client names private. Ask on a call and I can explain the kind of work and how I handled it."),
    q("Do you take on small projects?", "Yes. A single landing page, one article or a one-off SEO audit are all fine starting points."),
    q("Can you join a project that has already started?", "Tell me where it stands. I'll look at what exists and say honestly whether to continue it or rebuild parts."),
    q("Will you work with my existing designer or team?", "I can. We agree who does what before starting, and everyone sees the same weekly previews."),
    q("Do you offer ongoing work after a project?", "Yes. SEO management and monthly articles are ongoing services, and other changes can be quoted as they come up."),
    q("How do you keep my information confidential?", "I'll sign an NDA if you ask, and I only ask for the access the work needs."),
    q("Can I start with a small first task?", "Yes. Every project gets its own written quote, so a small, clearly defined first task is an easy way to see how we work together."),
    q("Why hire a freelancer instead of an agency?", "You talk straight to the person building it, with no account managers in between, and you see the work every week. An agency makes sense when you need many people at once."),
    q("Are you free to take work right now?", "It depends on current projects. Send your timing in the quote builder and I'll tell you honestly whether I can meet it."),
    q("Do you pass work on to other people?", "No. If a project ever needed another person, I would tell you and ask first."),
  ],

  "/experience/atlass-ai-product-support-engineer": [
    q("What does your AI Product & Support Engineer role involve?", "Building AI-powered features into web products, integrating AI services and giving technical support."),
    q("Do you train your own AI models?", "My work is about integrating AI services through their APIs into products, rather than training models from scratch."),
    q("Which AI model have you used in your own projects?", "My enterprise platform project helps draft blog content with LLaMA 3.3 70B running on Groq."),
    q("Can you add AI to my existing product?", "Usually, if it can call an API from a server. Tell me how it's built and I'll say what's involved."),
    q("Is my company data safe with an AI feature?", "We limit what the model can see, keep API keys on the server and check what comes back. The AI chatbot article explains the risks."),
    q("Does an AI feature need looking after?", "A little. Model providers change and usage grows, so I add limits and logs and show you how to keep an eye on it."),
    q("Does AI-written content get published automatically?", "No. Drafting tools I build include a review step before anything goes live."),
    q("How does your degree connect to AI work?", "My B.Tech is in Computer Science Engineering with a focus on AI and Data Science."),
    q("When should a business not use AI?", "When a simple rule, a search box or a well-written FAQ solves the problem. I'll say so instead of adding AI for its own sake."),
    q("Can you show me an AI feature you've built?", "The enterprise platform project includes AI-assisted blog writing, and I can walk you through how it works on a call."),
  ],

  "/experience/atlass-trainee-forward-deployment-engineer": [
    q("What is a Forward Deployment Engineer?", "An engineer who works close to clients: understanding what they need, then helping build and support it."),
    q("When did you join Atlass Partners?", "In May 2026, as a trainee Forward Deployment Engineer. In August 2026 I moved to AI Product & Support Engineer."),
    q("What did you do with client requirements?", "I worked with clients to understand them, identified the technical needs and developed features with the team."),
    q("Did you handle website maintenance as a trainee?", "Yes. I maintained and improved company websites, including their interface, content and functionality."),
    q("What kind of support did you give?", "Technical support across products and clients, covering both development and business needs."),
    q("Will you help me work out what I actually need?", "Yes. Turning a business request into a clear technical plan is something I was trained to do on real client work."),
    q("Can I hire Atlass Partners through this site?", "No. This site is for my own freelance work. Contact Atlass Partners directly for their services."),
    q("Do you explain progress to non-technical people?", "Yes. Your weekly note says what changed, what comes next and what I need from you, without jargon."),
    q("Which skills did the traineeship use?", "Requirements gathering, web development, technical support and collaboration."),
    q("How does this experience shape your quotes?", "I write down what's included and what isn't, because unclear requirements are where projects usually go wrong."),
  ],

  "/experience/scaleneworks-intern": [
    q("What was your internship about?", "Building responsive web applications with database integration over two months."),
    q("When did you intern at ScaleneWorks?", "From May to June 2025."),
    q("Which technologies did you use as an intern?", "HTML, CSS, JavaScript, back-end technologies and MySQL."),
    q("What did you do with MySQL there?", "I connected MySQL databases to the web applications I built."),
    q("Do you make sites that work on phones?", "Yes. Responsive interfaces were a core part of the internship and are part of every website I build."),
    q("What did you learn about teamwork there?", "Collaborating, debugging together and following a structured development process."),
    q("Can you still build without a framework?", "Yes. The internship was built on HTML, CSS and JavaScript, which is the base underneath React and Next.js."),
    q("Did you build real applications as an intern?", "Yes, I built several web applications during those two months."),
    q("How has your work grown since the internship?", "Since then I've taken freelance projects, built a platform and a chat app, and joined Atlass Partners."),
    q("Can you provide references?", "Ask me on a call and I'll share what I'm allowed to."),
  ],

  "/experience/hranker-web-content-writer": [
    q("What did you do at HRanker?", "I wrote web content there as a remote intern."),
    q("How long were you at HRanker?", "From April 2024 to September 2025, about a year and a half."),
    q("Was the HRanker internship remote?", "Yes. I worked from India, remotely."),
    q("Did you study while writing for HRanker?", "Yes. The internship ran alongside my B.Tech in Computer Science Engineering."),
    q("Can you write content for my website?", "Yes. Source-backed blog writing is one of my five services, and words for a website can be part of a website quote."),
    q("How are your blog articles different from ordinary web content?", "Every factual claim links to a source you can open, and you approve the article before it goes out."),
    q("Do you know SEO as well as writing?", "Yes. I manage SEO as a freelance service, so articles are planned around what people search for."),
    q("Can one person write the article and build the page?", "Yes. I do both, so the article, the page it sits on and its search settings fit together."),
    q("Do I own the articles you write for me?", "Yes. Once the final payment is made, the work is yours."),
    q("Where can I see how you write now?", "The blog on this site shows the format: plain words, numbered citations and a source list."),
  ],

  "/services": [
    q("Can I combine several services?", "Yes. For example, a website, its SEO and monthly articles can all go into one quote."),
    q("Which service do I need?", "If something needs building, start with Websites or SaaS applications. If you have a site nobody finds, start with SEO management. Not sure? The free first call sorts it out."),
    q("Do you offer fixed packages?", "No. Every project gets a written quote based on what you need."),
    q("What is included in a written quote?", "The scope, timeline and delivery date, plus the free bug-fix period agreed for your project."),
    q("Can the scope change during a project?", "Yes. We discuss the change first and write down any effect on the quote or date before I do it."),
    q("What if I only need a few fixes?", "Small fixes are welcome. Describe them in the quote builder and I'll quote them."),
    q("Do you provide hosting?", "I set up deployment for you. Hosting and domain accounts are best kept in your name, so they stay yours."),
    q("What happens if something breaks after launch?", `${TERMS.bugfix} Report it and I'll fix whatever is covered.`),
    q("Will you sign a non-disclosure agreement?", TERMS.nda),
    q("How soon can you start?", "That depends on current work. Tell me your timing and I'll confirm whether I can meet it."),
  ],

  "/services/websites": [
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

  "/services/saas": [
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

  "/services/blog-writing": [
    q("What does source-backed writing mean?", "Each factual claim links to a source you can open, such as official documentation, and the article lists its sources at the end."),
    q("What if there is no reliable source for a point?", "It is left out, or clearly marked as an opinion, mine or yours."),
    q("Can you write about my industry?", "If the topic can be researched from reliable sources, yes. Send me your audience and topics and I'll tell you honestly."),
    q("How many revisions are included?", "Revisions are agreed in your quote, so you know before we start."),
    q("Who owns the articles you write for me?", "You do, after the final payment."),
    q("Do you use AI tools when writing client articles?", "AI tools can help with drafting. What makes an article trustworthy is that every claim is tied to a real source and you approve it before it goes out."),
    q("Will you publish the article on my site?", "Yes, if you want. Publishing on your site is one of the options in the quote builder."),
    q("Can you write articles every month?", "Yes. Monthly articles are an ongoing option."),
    q("Who chooses the topics?", "We choose together. A topic and search-intent plan comes first, then the writing."),
    q("Will blog posts bring me customers?", "They can help people find and trust you, but no one can promise traffic or sales. Search Console shows how each article performs."),
  ],

  "/services/ai-integration": [
    q("What AI features can you add to my website?", "A chat assistant, a content drafting tool or workflow automation, connected through a hosted model API."),
    q("Where are my AI API keys stored?", "On the server, never in the browser."),
    q("What happens if the AI service is down?", "The feature is built with a fallback, so the rest of your site keeps working."),
    q("Can a chatbot answer from my own content?", "It can be set up to answer from your help pages or documents, with its limits stated clearly to visitors."),
    q("Will customers know they're talking to AI?", "I recommend saying so plainly and giving people an easy way to reach a person."),
    q("Can you limit how much the AI is used?", "Yes. Input limits, usage caps and alerts keep it under control."),
    q("Which AI provider will you use?", "We pick the one that fits your task. My platform project used LLaMA 3.3 70B on Groq."),
    q("Can you automate repetitive office tasks?", "Often, yes. Describe the task step by step and I'll say whether automation, AI or neither is worth it."),
    q("Will the AI make mistakes?", "Sometimes. That is why drafts are reviewed before publishing and risky actions need a person's approval."),
    q("Is there a small way to try AI?", "Yes. One focused feature is a sensible first step, with no rebuild."),
  ],

  "/services/seo-management": [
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
    q("Are these real projects?", "Yes. Both are products I built, with the stack and features listed on their pages."),
    q("Why are there illustrations instead of screenshots?", "The previews are animated sketches of how each product works. On a call I can walk you through the details."),
    q("Can I see the source code of these projects?", "The repositories aren't public. I can explain how any part was built on a call."),
    q("Is your client work shown here?", "No client names or client work are published. This page shows my own projects and the kind of freelance work I take on."),
    q("Can you build something like these for my business?", "Yes. Tell me which parts you like and what your business needs, and I'll quote it."),
    q("Which project shows your back-end skills best?", "The chat app for live messaging with Socket.IO and MongoDB, and the enterprise platform for dashboards, calculators and email workflows."),
    q("What kind of teams would use the enterprise platform?", "Teams that hire, estimate costs and publish content, and want all of it behind one protected dashboard."),
    q("Will you maintain what you build for me?", "If you want me to. Maintenance and changes can be quoted separately after the bug-fix period."),
    q("Can you work on my existing codebase?", "Often, yes. Share how it's built and what you need, and I'll look before committing."),
    q("How large a project can you take on?", "It depends on scope and timeline. If a job really needs a team, I'll tell you."),
  ],

  "/work/enterprise-web-platform": [
    q("What problem does the enterprise platform solve?", "It brings hiring, cost estimates, blog content, customer records and emails into one protected dashboard."),
    q("What are EOR and HRO calculators?", "Tools that estimate costs for Employer of Record and HR outsourcing services, so a figure is available quickly."),
    q("How does its AI blog writing work?", "It drafts with LLaMA 3.3 70B running on Groq, as an assistant to a person who decides what gets published."),
    q("How is the admin area protected?", "With JWT-based sign-in, so only authorised users reach the dashboard."),
    q("Which database does the platform use?", "Supabase."),
    q("Where is the platform hosted?", "On Vercel."),
    q("Does the platform handle job applications?", "Yes. Its careers section manages open roles and applications."),
    q("How does the platform send emails?", "Through automated email workflows built with Resend."),
    q("Can the platform work as a CRM?", "It includes CRM and content management, so customer records and site content live in one place."),
    q("Could you build a cost calculator for my business?", "Yes. Custom calculators are one of the options for SaaS work in the quote builder."),
  ],

  "/work/real-time-chat-application": [
    q("How do messages appear instantly?", "The app uses Socket.IO to push each message to everyone in the conversation as soon as it is sent."),
    q("Does the chat app support group conversations?", "Yes, both direct and group conversations."),
    q("Can people see who is online?", "Yes. It shows presence, typing and delivery status."),
    q("Are old messages saved?", "Yes, chat history is stored in MongoDB."),
    q("Can people share files in the chat?", "Yes. File uploads are handled with Cloudinary."),
    q("How do users sign in to the chat?", "With JWT sign-in and role-based permissions."),
    q("Is the chat end-to-end encrypted?", "End-to-end encryption isn't one of its features. If your product needs it, say so at the start, because it changes the design."),
    q("Can you add live chat to my product?", "Yes. Real-time chat or live updates can be part of a SaaS build."),
    q("Would this work for customer support?", "The same building blocks can power a support chat, plus what support needs, such as assigning conversations."),
    q("What is Socket.IO?", "A library that keeps a live connection between browser and server, so data can be sent both ways instantly."),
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

  "/quote": [
    q("Is getting a quote free?", `Yes. Asking costs nothing. ${TERMS.firstCall}`),
    q("What happens to the details I type in the quote builder?", "They stay in your browser until you send them by WhatsApp or email. Nothing is saved on a server."),
    q("How do I book the free call?", bookingAnswer),
    q("Why does every quote look different?", "Two websites can need very different work, so each quote is written around yours."),
    q("Can I change my answers after sending?", "Yes. Send a new message with what changed. Nothing is fixed until you agree to the written quote."),
    q("What should I write in the project description?", "What you want to build, who it's for and anything that has to work a certain way."),
    q("Can I send my quote request by email?", "Yes. The Email button opens your mail app with the brief already written."),
    q("What if my email app doesn't open?", "Use Copy, then paste the brief into any email or message to me."),
    q("Am I committed once I ask for a quote?", "No. Nothing starts until you agree to the written quote."),
    q("When is the first payment due?", "Half is paid to start the work, after you've agreed the quote."),
  ],

  "/contact": [
    q("Should I email or message you?", "WhatsApp suits quick questions. Email is best for details, files and longer briefs."),
    q("How do I call you?", "Use the Call button. It dials on a phone and shows the number on a computer."),
    q("When is a good time to call?", callTimeAnswer),
    q("Is the first call a phone or video call?", "Whichever you prefer. Tell me when you book and we'll set it up."),
    q("Can we meet in person?", "Ask. If meeting would help the project, we can see what's possible."),
    q("Can recruiters contact you?", "You're welcome to get in touch by email or LinkedIn and say what the role is."),
    q("What should my first message include?", "What you need, who it's for, your current website if you have one and your timing."),
    q("Will my details be shared with anyone?", "No. I use them to reply and to do the work we agree."),
    q("Can I send you files?", "Yes, attach them to an email."),
    q("Do you work with clients in other time zones?", "Remote work is fine. We agree call times that suit both of us."),
  ],

  "/skills": [
    q("Which technologies do you work with most?", "React and Next.js on the front end and Node.js on the back end, with MongoDB, MySQL or Supabase for data."),
    q("Do you use TypeScript?", "Yes, including in the enterprise platform project."),
    q("Can you work with Python?", "Python is one of the languages I know. Tell me what it's for and I'll say if I'm the right fit."),
    q("Do you design as well as code?", "I design layouts and build them. For logos and brand identity, ask first and I'll tell you if you'd be better served by a specialist."),
    q("What SEO tools do you use?", "Google Search Console and Google Business Profile, plus speed checks such as PageSpeed Insights."),
    q("Do you use Git?", "Yes. Git and GitHub are part of my everyday toolkit."),
    q("What have you built with Socket.IO?", "A real-time chat app with direct and group messaging, presence and typing indicators."),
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
    q("Why isn't your phone number on the résumé?", "To keep it off a public document. Use the Call button on the contact page."),
    q("Is this résumé up to date?", "It is built from the same information as the experience pages, so they always match."),
    q("Have you finished your degree?", "Not yet. I'm studying B.Tech CSE (AI and Data Science) and expect to finish in 2027."),
    q("Which tools appear on your résumé?", "React, Next.js, Node.js, TypeScript, Python, MongoDB, MySQL, Supabase and Git among them, grouped by area."),
    q("Which projects are on your résumé?", "The Enterprise Web Platform and the Real-Time Chat Application, with the tools used in each."),
    q("What is your current job title?", "AI Product & Support Engineer at Atlass Partners, alongside freelance work."),
    q("Can you send a tailored résumé?", "Email me what you need it for and I'll tailor it."),
    q("Do you have a LinkedIn profile?", "Yes, it's linked near the top of the résumé."),
    q("Do you hold any certifications?", "None are listed here. If one matters for your project, ask me."),
  ],

  "/privacy": [
    q("Does this site use cookies?", "It sets no advertising or analytics cookies, and Microsoft Clarity is set to run without them. The booking window, which opens only when you ask for it, is Cal.com's and may set its own."),
    q("Is there any analytics or tracking?", "Yes. Microsoft Clarity records clicks, scrolling and replays of visits, without cookies. What you type into fields is hidden from it."),
    q("Does this site store my name or project details?", "No. The quote builder works inside your browser, and nothing you type is stored on a server."),
    q("What data does the hosting company collect?", "Vercel processes technical request data, such as your IP address, to serve pages and keep them secure."),
    q("Can I opt out of the visit recordings?", "Yes. Switch on Global Privacy Control or Do Not Track in your browser, or block clarity.ms with a content blocker. The rest of the site works the same."),
    q("What happens when I tap WhatsApp?", "WhatsApp opens with a message written for you. Its own privacy terms apply once you use it."),
    q("What happens when I book a time?", "A Cal.com calendar opens. Cal.com handles the name, email and time you enter under its own privacy terms."),
    q("What does the site remember on my device?", "Your sticker book and your display switches, kept in your browser's local storage. Clearing site data removes them."),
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
