/**
 * Hardcoded service pages - slugs must match src/db/menuData.js
 * Hero images: Unsplash (hotlink-safe for <img>).
 */

export const SERVICE_SLUGS = [
  "search-engine-optimization",
  "search-engine-marketing",
  "social-media-marketing",
  "influencer-marketing",
  "software-development-and-app-creation",
  "graphics-designing",
  "video-editing",
];

const U = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const SERVICES = {
  /* ──────────────────────────────────────────────
   * 1. Search Engine Optimization
   * ────────────────────────────────────────────── */
  "search-engine-optimization": {
    title: "Search Engine Optimization",
    metaDescription:
      "Organic search strategies that increase your website visibility, drive qualified traffic, and build long-term authority on Google and other search engines.",
    heroImage: U("photo-1460925895917-afdab827c52f"),
    secondaryImage: U("photo-1551288049-bebda4e38f71", 1000),
    tertiaryImage: U("photo-1432888498266-38ffec3eaf0a", 1000),
    excerpt:
      "Rank higher on search engines and drive organic traffic with data-driven SEO strategies built for long-term growth.",
    intro: [
      "Search Engine Optimization is the foundation of sustainable online growth. We help businesses improve their organic search rankings, attract qualified visitors, and build long-term authority through technical SEO, content strategy, and link building.",
      "Our approach goes beyond keyword stuffing and quick fixes. We focus on understanding your audience's search behavior, creating valuable content that answers their questions, and building a website structure that search engines love to crawl and index.",
      "Whether you are a local business looking to dominate your area or an established brand competing nationally, our SEO strategies are tailored to your market, your competition, and your growth goals.",
    ],
    highlights: [
      "Comprehensive technical SEO audits and fixes",
      "Keyword research and content strategy development",
      "On-page optimization for pages, blogs, and landing pages",
      "Link building and domain authority growth",
      "Local SEO and Google Business Profile optimization",
      "Regular ranking reports and traffic analysis",
    ],
    process: [
      "Audit: Full technical and content review of your website and competitor landscape.",
      "Strategy: Keyword mapping, content planning, and priority roadmap.",
      "Optimize: On-page fixes, content creation, and technical improvements.",
      "Build Authority: Link acquisition, outreach, and digital PR.",
      "Report: Monthly performance reports and quarterly strategy reviews.",
    ],
    stats: [
      { value: "340%", label: "Average organic traffic increase" },
      { value: "Top 10", label: "Ranking results for target keywords" },
      { value: "65%", label: "Lower cost per acquisition vs paid ads" },
      { value: "150+", label: "SEO campaigns delivered" },
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "SEMrush",
      "Ahrefs",
      "Screaming Frog",
      "Moz",
      "Surfer SEO",
      "Hotjar",
    ],
    faqs: [
      {
        question: "How long before I see results from SEO?",
        answer:
          "Most clients see measurable ranking improvements within 3 to 6 months. Quick wins like technical fixes and content updates can drive results in as little as 4 weeks, while competitive keywords take longer to build authority for.",
      },
      {
        question: "Is SEO still worth it compared to paid ads?",
        answer:
          "Absolutely. SEO delivers compounding returns over time. While paid ads stop driving traffic the moment you pause spending, organic rankings continue to bring visitors without ongoing ad costs. Most businesses benefit from both working together.",
      },
      {
        question: "Do you guarantee first page rankings?",
        answer:
          "No legitimate SEO provider can guarantee specific rankings because search algorithms are controlled by Google. What we guarantee is a transparent, proven process that consistently improves organic visibility, traffic, and conversions for our clients.",
      },
    ],
    benefitsBlurb:
      "Organic search builds compounding value over time. Every page we optimize and every link we earn continues working for your business long after the initial investment, reducing your dependence on paid advertising.",
    closing:
      "Ready to grow your organic traffic and reduce your cost per lead? Let us build an SEO strategy aligned with your business goals.",
  },

  /* ──────────────────────────────────────────────
   * 2. Search Engine Marketing - Google Ads
   * ────────────────────────────────────────────── */
  "search-engine-marketing": {
    title: "Search Engine Marketing - Google Ads",
    metaDescription:
      "Get more leads, sales, and website traffic with professional Google Ads campaigns. Strategic SEM services that deliver measurable ROI for businesses of all sizes.",
    heroImage: U("photo-1533750349088-cd871a92f312"),
    secondaryImage: U("photo-1611162617474-5b21e879e113", 1000),
    tertiaryImage: U("photo-1557838923-2985c318be48", 1000),
    excerpt:
      "Reach customers actively searching for your services with targeted Google Ads campaigns that generate quality leads and conversions.",
    intro: [
      "Grow your business faster with professional Search Engine Marketing services. We help businesses reach potential customers through highly targeted Google Ads campaigns that generate quality traffic, leads, phone calls, and conversions.",
      "We provide complete Google Ads management services for businesses of all sizes. Our SEM specialists create customized advertising campaigns based on your business goals, industry, audience, and budget.",
      "From Google Search Ads and Display Advertising to YouTube Ads and Remarketing Campaigns, every campaign is built to maximize your return on ad spend while keeping costs under control.",
    ],
    highlights: [
      "Google Search Ads for high-intent keyword targeting",
      "Google Display Ads for brand awareness across millions of websites",
      "YouTube video advertising campaigns",
      "Remarketing campaigns to re-engage past visitors",
      "Landing page optimization and conversion tracking setup",
      "PPC campaign management with performance monitoring and reporting",
    ],
    process: [
      "Business Analysis: Understand your goals, audience, and competitors.",
      "Keyword Research: Identify the most effective keywords for your campaigns.",
      "Campaign Setup: Create optimized campaign structures and targeting settings.",
      "Ad Copy Creation: Write compelling ads designed to improve click-through and conversion rates.",
      "Conversion Tracking: Implement tracking systems to measure leads, sales, and user actions.",
      "Campaign Optimization: Continuously improve campaigns for higher performance and lower costs.",
    ],
    stats: [
      { value: "2.8x", label: "Average return on ad spend" },
      { value: "65%", label: "Lower cost per acquisition" },
      { value: "200+", label: "Google Ads campaigns managed" },
      { value: "48hr", label: "Campaign launch turnaround" },
    ],
    tools: [
      "Google Ads",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Keyword Planner",
      "SEMrush",
      "Unbounce",
      "Google Looker Studio",
      "Hotjar",
    ],
    faqs: [
      {
        question: "How much should I budget for Google Ads?",
        answer:
          "Budget depends on your industry, competition, and goals. We work with businesses spending from $500 to $50,000+ per month. During the strategy phase, we recommend a budget based on your target cost per lead and expected conversion rates.",
      },
      {
        question: "How quickly can Google Ads generate results?",
        answer:
          "Google Ads can start driving traffic within 24 to 48 hours of campaign launch. However, we typically recommend a 2 to 4 week optimization period to refine targeting, bids, and ad copy for optimal performance.",
      },
      {
        question: "Do you manage both Search and Display campaigns?",
        answer:
          "Yes. We manage Google Search Ads, Display Network campaigns, YouTube video ads, Shopping campaigns, and Remarketing. We recommend the right mix based on your business type and objectives.",
      },
    ],
    benefitsBlurb:
      "Google Ads puts your business in front of people who are actively searching for what you offer. Combined with strategic bidding and continuous optimization, you get qualified leads at a predictable and scalable cost.",
    closing:
      "Reach the right audience at the right time with professional Google Ads management. Contact us today to launch high-performing campaigns for your business.",
  },

  /* ──────────────────────────────────────────────
   * 3. Social Media Marketing
   * ────────────────────────────────────────────── */
  "social-media-marketing": {
    title: "Social Media Marketing",
    metaDescription:
      "Grow your brand with result-driven social media advertising across Facebook, Instagram, LinkedIn, YouTube, and Reddit. Strategic campaigns that drive engagement, leads, and sales.",
    heroImage: U("photo-1611162616305-c69b3fa7fbe0"),
    secondaryImage: "/images/social-media-marketing.png",
    tertiaryImage: U("photo-1557838923-2985c318be48", 1000),
    excerpt:
      "Reach the right audience, increase brand awareness, and generate leads with strategic advertising across major social media platforms.",
    intro: [
      "Reach the right audience, increase brand awareness, generate leads, and grow your business with result-driven Social Media Marketing services. We create strategic advertising campaigns across major social media platforms to help businesses connect with potential customers and achieve measurable growth.",
      "From Facebook and Instagram advertising to LinkedIn, YouTube, and Reddit Ads, our social media marketing solutions are designed to maximize engagement, conversions, and return on investment.",
      "We help businesses create impactful advertising campaigns across multiple platforms based on their audience, goals, and industry. Every campaign is backed by data, optimized continuously, and reported transparently.",
    ],
    highlights: [
      "Facebook Ads for lead generation, conversions, and retargeting",
      "Instagram Ads for stories, reels, and visual brand campaigns",
      "LinkedIn Ads for B2B marketing and professional audience targeting",
      "YouTube video advertising for engagement and brand awareness",
      "Reddit Ads for niche community targeting and interest-based promotion",
      "Cross-platform remarketing and conversion optimization",
    ],
    process: [
      "Business and Audience Research: Analyze your goals, competitors, and target audience.",
      "Campaign Strategy Development: Create customized strategies based on platform performance and audience behavior.",
      "Creative Content and Ad Setup: Design engaging creatives and set up optimized campaigns.",
      "Audience Targeting: Target users based on interests, demographics, behavior, and conversion intent.",
      "Campaign Monitoring and Optimization: Continuously improve campaigns through testing and analytics.",
      "Reporting and Growth Analysis: Deliver regular performance reports with actionable insights.",
    ],
    stats: [
      { value: "4.7x", label: "Average return on ad spend" },
      { value: "320%", label: "Increase in social engagement" },
      { value: "5", label: "Platforms managed" },
      { value: "180+", label: "Social campaigns delivered" },
    ],
    tools: [
      "Meta Ads Manager",
      "Instagram Business",
      "LinkedIn Campaign Manager",
      "YouTube Studio",
      "Reddit Ads",
      "Canva Pro",
      "Hootsuite",
      "Google Analytics 4",
    ],
    faqs: [
      {
        question: "Which social media platform is best for my business?",
        answer:
          "It depends on your audience and goals. Facebook and Instagram work well for B2C businesses and eCommerce. LinkedIn is ideal for B2B services and professional targeting. YouTube is great for brand storytelling, and Reddit works for niche communities and tech audiences. We recommend the right mix during our strategy phase.",
      },
      {
        question: "How much should I spend on social media ads?",
        answer:
          "We work with budgets of all sizes and recommend a starting investment based on your industry, competition, and campaign goals. During the planning phase, we outline expected reach, engagement, and cost per result so you can make informed decisions.",
      },
      {
        question: "Do you create the ad content and visuals?",
        answer:
          "Yes. Our team handles ad copywriting, visual design, and video content creation for your campaigns. We create platform-optimized creatives that are designed to stop the scroll and drive action.",
      },
    ],
    benefitsBlurb:
      "Social media advertising gives you direct access to highly engaged audiences on the platforms they use every day. With precise targeting, creative storytelling, and continuous optimization, every campaign is built to deliver real business results.",
    closing:
      "Build your brand, attract targeted customers, and increase sales with professional Social Media Marketing services. Contact us today to launch powerful campaigns across Facebook, Instagram, LinkedIn, YouTube, and Reddit.",
  },

  /* ──────────────────────────────────────────────
   * 4. Influencer Marketing
   * ────────────────────────────────────────────── */
  "influencer-marketing": {
    title: "Influencer Marketing",
    metaDescription:
      "Connect your brand with influential creators across fashion, travel, food, tech, fitness, and entertainment. Strategic influencer campaigns that build credibility and drive growth.",
    heroImage: U("photo-1557804506-669a67965ba0"),
    secondaryImage: U("photo-1560472355-536de3962603", 1000),
    tertiaryImage: U("photo-1522202176988-66273c2fd55f", 1000),
    excerpt:
      "Partner with the right influencers and connect your business with highly engaged audiences through authentic digital promotion campaigns.",
    intro: [
      "Whether you are launching a new product, promoting a service, increasing social media reach, or building brand credibility, influencer marketing provides direct access to highly engaged communities and niche audiences.",
      "We connect brands with influential creators across fashion, travel, food, tech, fitness, business, entertainment, and education. Our team handles everything from influencer research and outreach to campaign coordination and performance reporting.",
      "Influencer marketing works because people trust recommendations from creators they follow regularly. Our campaigns are designed to feel authentic, reach the right communities, and deliver measurable results for your business.",
    ],
    highlights: [
      "Influencer research and selection across multiple industries",
      "Campaign strategy development and content planning",
      "Influencer outreach, negotiation, and coordination",
      "Sponsored content and product promotion campaigns",
      "Brand ambassador programs for long-term partnerships",
      "Campaign reporting and analytics with ROI tracking",
    ],
    process: [
      "Discovery: Understand your brand, goals, target audience, and campaign objectives.",
      "Influencer Research: Identify and vet creators based on audience demographics, engagement rates, and content quality.",
      "Outreach and Coordination: Handle communication, contracts, content briefs, and timelines.",
      "Campaign Execution: Manage content creation, approvals, posting schedules, and platform coordination.",
      "Reporting: Deliver detailed performance reports with reach, engagement, conversions, and ROI analysis.",
    ],
    stats: [
      { value: "11x", label: "Higher ROI than traditional advertising" },
      {
        value: "89%",
        label: "Of marketers find influencer ROI comparable or better",
      },
      { value: "500+", label: "Influencer partnerships managed" },
      { value: "8+", label: "Industry verticals covered" },
    ],
    tools: [
      "Instagram",
      "YouTube",
      "TikTok",
      "Facebook",
      "Twitter / X",
      "Influencer CRM",
      "Google Analytics 4",
      "Social Blade",
    ],
    faqs: [
      {
        question: "How do you choose the right influencers for my brand?",
        answer:
          "We evaluate influencers based on audience demographics, engagement rates, content quality, brand alignment, and past campaign performance. We prioritize creators whose audience matches your target customers rather than just focusing on follower count.",
      },
      {
        question:
          "Do you work with micro-influencers or only large accounts?",
        answer:
          "We work with influencers across all tiers, from nano and micro-influencers with highly engaged niche audiences to celebrities and macro-influencers for mass reach campaigns. The right choice depends on your goals and budget.",
      },
      {
        question: "How do you measure influencer campaign success?",
        answer:
          "We track reach, impressions, engagement rate, website traffic, lead generation, and conversions. Every campaign includes detailed reporting so you can see exactly what impact the collaboration delivered for your business.",
      },
    ],
    benefitsBlurb:
      "Influencer marketing builds trust faster than traditional advertising because recommendations come from voices your audience already follows and respects. Strategic partnerships help your brand reach new communities with authentic, relatable content.",
    closing:
      "Partner with the right influencers and connect your business with highly engaged audiences. Contact us today to launch your influencer marketing campaign.",
  },

  /* ──────────────────────────────────────────────
   * 5. Software Development and App Creation
   * ────────────────────────────────────────────── */
  "software-development-and-app-creation": {
    title: "Software Development and App Creation",
    metaDescription:
      "Custom websites, web apps, and mobile applications built with modern frameworks, clean code, and performance-first architecture. Engineering that ships fast and scales reliably.",
    heroImage: U("photo-1498050108023-c5249f4df085"),
    secondaryImage: U("photo-1461749280684-dccba630e2f6", 1000),
    tertiaryImage: U("photo-1555066931-4365d14bab8c", 1000),
    excerpt:
      "Custom websites, web applications, and mobile apps built with modern frameworks, clean architecture, and a focus on performance.",
    intro: [
      "Your website or application is often the core of how you sell and serve customers. We build with modern stacks, clean architecture, and accessibility in mind so experiences load quickly, work on real devices, and are easier to extend over time.",
      "From marketing sites and CMS-driven platforms to full-featured web applications and mobile apps, we partner closely on requirements, milestones, and handoff so your team can operate what we ship.",
      "We write clean, well-documented code and follow engineering best practices. Every project includes automated testing, deployment pipelines, and a smooth workflow that your team can maintain independently.",
    ],
    highlights: [
      "Marketing and corporate websites with CMS workflows",
      "Custom web applications and SaaS platforms",
      "Mobile app development for iOS and Android",
      "API development and third-party integrations",
      "Responsive layouts and cross-browser testing",
      "Documentation, deployment support, and ongoing maintenance",
    ],
    process: [
      "Discovery: Users, flows, integrations, and success criteria.",
      "Architecture: Stack choices, data model, and project milestones.",
      "Build: Iterative development with regular demos and visible progress.",
      "QA: Accessibility, performance, security, and edge-case testing.",
      "Launch: Hosting, DNS, monitoring, and knowledge transfer.",
    ],
    stats: [
      { value: "99.9%", label: "Uptime guarantee" },
      { value: "< 2s", label: "Average page load time" },
      { value: "80+", label: "Projects delivered" },
      { value: "100%", label: "Lighthouse score target" },
    ],
    tools: [
      "React / Next.js",
      "Node.js",
      "TypeScript",
      "React Native / Flutter",
      "PostgreSQL",
      "AWS / Vercel",
      "Docker",
      "GitHub Actions",
      "Figma to Code",
    ],
    faqs: [
      {
        question: "Which tech stack do you recommend?",
        answer:
          "It depends on your project requirements. For most web applications, we recommend React or Next.js on the frontend with Node.js on the backend. For mobile apps, we use React Native or Flutter for cross-platform development. We select the stack based on performance needs, team familiarity, and long-term maintainability.",
      },
      {
        question: "Do you build mobile apps as well as websites?",
        answer:
          "Yes. We build native and cross-platform mobile applications for iOS and Android using React Native and Flutter. We also develop progressive web apps that deliver app-like experiences directly through the browser.",
      },
      {
        question: "Do you provide ongoing maintenance after launch?",
        answer:
          "Yes. We offer monthly retainer plans that cover bug fixes, security updates, performance monitoring, and feature iterations. We also provide documentation and training so your team can handle day-to-day operations.",
      },
    ],
    benefitsBlurb:
      "Maintainable code and thoughtful UX reduce long-term cost. Fewer emergency fixes, faster feature cycles, and a digital foundation that grows with your business.",
    closing:
      "Have a product, website, or app to build? We will translate your requirements into a technical plan and ship software your team can own.",
  },

  /* ──────────────────────────────────────────────
   * 6. Graphics Designing (under Creatives)
   * ────────────────────────────────────────────── */
  "graphics-designing": {
    title: "Graphics Designing",
    metaDescription:
      "Brand systems, marketing collateral, logos, and digital visuals that look premium and stay consistent across every customer touchpoint.",
    heroImage: U("photo-1626785774573-4b799315345d"),
    secondaryImage: U("photo-1561070791-2526d30994b5", 1000),
    tertiaryImage: U("photo-1558655146-9f40138edfeb", 1000),
    excerpt:
      "Identity, layout, and campaign creative that strengthen recognition and trust across every platform.",
    intro: [
      "Strong design signals credibility before a single word is read. We craft visual systems, marketing assets, and campaign creative that feel intentional, so your brand is recognizable in the feed, on the shelf, and in the inbox.",
      "From logo design and brand guidelines to full campaign graphics, we balance aesthetics with practicality: files your team can use, specs vendors can print, and templates that keep quality consistent as you scale.",
      "Our designers bring a sharp eye for detail and a deep understanding of visual trends. We create designs that do not just look great today but remain timeless and adaptable as your brand evolves.",
    ],
    highlights: [
      "Logo design and brand identity development",
      "Brand guidelines and asset libraries",
      "Social, display, and print-ready campaign graphics",
      "Pitch decks, one-pagers, and sales enablement design",
      "UI-ready mockups and handoff for web and product teams",
      "Packaging design and environmental graphics",
    ],
    process: [
      "Brief and audit: Goals, audience, and existing brand equity.",
      "Concept: Directions that explore tone, color, and typography.",
      "Refine: Lock the system and production rules.",
      "Produce: Roll out templates and campaign sets.",
      "Support: Updates, seasonal refreshes, and brand guardian reviews.",
    ],
    stats: [
      { value: "98%", label: "Client satisfaction rate" },
      { value: "3x", label: "Faster asset production" },
      { value: "500+", label: "Brand assets delivered" },
      { value: "40+", label: "Industries served" },
    ],
    tools: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Figma",
      "Adobe InDesign",
      "Canva Pro",
      "Sketch",
      "After Effects",
      "Blender",
    ],
    faqs: [
      {
        question: "Do you provide source files?",
        answer:
          "Yes, always. You receive fully editable source files in industry-standard formats (AI, PSD, Figma, etc.) along with exported production files. We believe you should own every asset we create.",
      },
      {
        question: "Can you match our existing brand style?",
        answer:
          "Absolutely. We start every project with a thorough audit of your existing brand materials. Whether extending a system or refreshing it, consistency with your established identity is a priority.",
      },
      {
        question: "How many revision rounds are included?",
        answer:
          "Our standard packages include 3 rounds of revisions per deliverable. We also offer structured feedback sessions to make sure revisions are focused and efficient.",
      },
    ],
    benefitsBlurb:
      "Consistent design shortens decision cycles: customers recognize you faster, partners trust you more, and internal teams ship materials without reinventing the wheel.",
    closing:
      "Elevate how your brand looks and feels everywhere it shows up. Let us define a visual system that scales with your ambitions.",
  },

  /* ──────────────────────────────────────────────
   * 7. Video Editing Service (under Creatives)
   * ────────────────────────────────────────────── */
  "video-editing": {
    title: "Video Editing Service",
    metaDescription:
      "Professional post-production: storytelling, motion, sound, and platform-ready exports for ads, social, and long-form content.",
    heroImage: U("photo-1574717024653-61fd2cf4d44d"),
    secondaryImage: U("photo-1535016120720-40c646be5580", 1000),
    tertiaryImage: U("photo-1492691527719-9d1e07e534b4", 1000),
    excerpt:
      "Cut, grade, and package video that holds attention and drives action across every platform.",
    intro: [
      "Great video is built in the edit: pacing, clarity, and emotion. We take your raw footage, whether it is interviews, product shots, UGC, or event captures, and shape it into stories that work for each platform's format and algorithm.",
      "Whether you need a 15-second hook for ads, a polished brand film, or a series of social cutdowns, we deliver masters and derivatives with consistent loudness, safe areas, and captions where needed.",
      "Our editors are storytellers first. We understand how to structure narratives that keep viewers watching until the end, and how to adapt that story across different aspect ratios and platform requirements.",
    ],
    highlights: [
      "Story structure, rough cuts, and fine edits",
      "Color correction and stylistic grading",
      "Sound design, music licensing guidance, and mix",
      "Motion graphics, lower thirds, and simple animation",
      "Exports for Reels, YouTube, broadcast specs, and web",
      "Subtitle and caption generation for accessibility",
    ],
    process: [
      "Ingest and organize: Proxies, naming, and selects.",
      "Assembly: Narrative arc, b-roll, and pacing pass.",
      "Polish: Color, audio, graphics, and brand compliance.",
      "Review: Structured feedback rounds with clear versions.",
      "Delivery: Master files plus platform-specific renditions.",
    ],
    stats: [
      { value: "78%", label: "Higher watch-through rate" },
      { value: "1200+", label: "Videos delivered" },
      { value: "4K+", label: "Resolution standard" },
      { value: "24hr", label: "Turnaround for rush edits" },
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "After Effects",
      "Final Cut Pro",
      "Audition",
      "Frame.io",
      "CapCut",
      "Cinema 4D",
    ],
    faqs: [
      {
        question: "What formats can you deliver?",
        answer:
          "We deliver in any format you need: MP4, MOV, ProRes, DNxHR, and more. We also provide platform-optimized exports pre-configured for YouTube, Instagram, TikTok, LinkedIn, and broadcast standards.",
      },
      {
        question: "Can you add motion graphics to existing videos?",
        answer:
          "Yes, we regularly enhance existing footage with animated titles, lower thirds, data visualizations, logo animations, and custom motion graphics to elevate production value.",
      },
      {
        question: "Do you provide music and sound effects?",
        answer:
          "We source royalty-free music and sound effects from premium libraries. For licensed tracks, we provide guidance on licensing and can handle the procurement process on your behalf.",
      },
    ],
    benefitsBlurb:
      "Professional editing increases watch time and recall. Tighter stories mean more people see your CTA, and technical quality keeps your brand from looking amateur next to competitors.",
    closing:
      "Turn footage into finished pieces that perform. Tell us your goals and platforms, and we will handle the rest of the pipeline.",
  },
};

export function getServiceBySlug(slug) {
  return SERVICES[slug] ?? null;
}

export const servicesCatalog = SERVICE_SLUGS.map((slug) => {
  const s = SERVICES[slug];
  return {
    slug,
    title: s.title,
    description: s.excerpt,
    imgSrc: s.heroImage,
  };
});
