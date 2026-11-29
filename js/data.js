// All site content lives here. Edit this file to update the site.
window.SITE = {
  name: "Nick Yu",
  email: "nickyu.career@gmail.com",
  phone: "(647) 465-6622",
  linkedin: "https://www.linkedin.com/in/nick-yu/",
  website: "http://nickyu.ca/",
  resumePdf: "files/Nick Yu Resume.pdf",

  nav: [
    { label: "Work", href: "index.html#work" },
    { label: "About", href: "about.html" },
    { label: "Resume", href: "resume.html" }
  ],

  hero: {
    current: { role: "Lead Product Manager, Go-to-Market", company: "IBM", url: "https://www.ibm.com/analytics" },
    previously: [
      { name: "Statflo", url: "https://www.statflo.com/" },
      { name: "LCBO", url: "https://www.lcbo.com/content/lcbo/en/corporate-pages/about-LCBO.html" },
      { name: "Cinchy", url: "https://www.cinchy.com/" },
      { name: "Arup", url: "https://www.arup.com/" },
      { name: "St. Michael's Hospital", url: "https://unityhealth.to/locations/st-michaels-hospital/" }
    ]
  },

  // Logo strip under the hero. width = display width in px, tuned so every logo looks the same size
  logos: [
    { name: "IBM Data & AI", image: "images/logo-ibm.png", url: "https://www.ibm.com/analytics", width: 70 },
    { name: "Statflo", image: "images/logo-statflo.png", url: "https://www.statflo.com/", width: 92 },
    { name: "LCBO", image: "images/logo-lcbo.png", url: "https://www.lcbo.com/content/lcbo/en/corporate-pages/about-LCBO.html", width: 118 },
    { name: "Cinchy", image: "images/logo-cinchy.png", url: "https://www.cinchy.com/", width: 86 },
    { name: "Arup", image: "images/logo-arup.png", url: "https://www.arup.com/", width: 92 },
    { name: "St. Michael's Hospital", image: "images/logo-st-michaels.png", url: "https://unityhealth.to/locations/st-michaels-hospital/", width: 130 }
  ],

  // Order here = order on the home page AND the next/previous links on case studies.
  // card = home page banner, banner = big image at the top of the case study.
  projects: [
    { slug: "textkit", title: "Taking Statflo into Banking", role: "Product Manager", company: "Statflo",
      card: "images/card-statflo.png", banner: "images/main-textkit.png", bannerSize: [2514, 1266],
      subtitle: "A case study about how I executed product management best practices to unlock a new market opportunity in the financial services space.",
      meta: { company: "Statflo", roles: ["Product Manager"], skills: ["User Interviews", "Journey Mapping", "Market Research", "Data Analysis"] },
      glance: { problem: "The pandemic pushed Statflo to find new revenue in financial services, but banks needed something TextKit couldn't do: receive a text from someone who wasn't already a customer.", did: "Led market and user research, ranked problems with a Kano model and a Python script, won Board approval for the business case, and drove Inbound SMS from PRD to an on-time launch.", result: "Statflo signed a prominent retail bank, beat its revenue target and expanded its addressable client base by 15%. Users rated the feature 6.8 out of 7 for ease of use." } },
    { slug: "lcbodesk", title: "Leaving&nbsp;a&nbsp;Legacy at&nbsp;the&nbsp;LCBO", role: "Product Manager", company: "LCBO|next",
      card: "images/card-lcbo.png", banner: "images/main-lcbodesk.png", bannerSize: [2514, 1266],
      subtitle: "A case study about how I built something that'll be used by LCBO co-op students for years to come, and the LCBO|next apps it supports, like MUDD.",
      meta: { company: "LCBO", roles: ["Product Manager", "Scrum Master"],
        skills: ["Rapid Prototyping", "User Interviews", "Journey Mapping", "Market Research", "Wireframing"] },
      glance: { problem: "LCBO|next had no formal way to receive or track bugs. Reports went to whoever users happened to know, external partners couldn't reach the team, and emails were lost between co-op terms.", did: "Spotted the gap, led 8 user interviews, chose to build instead of buying FreshDesk, wrote the PRD and led design of LCBOdesk. In the same term, I led MUDD, an app it supports.", result: "Executive go-ahead for a portal built to replace 2+ hours a week of avoidable back-and-forth, designed to outlast co-op terms and ready for the next team to build." } },
    { slug: "helping-patients", title: "Helping&nbsp;Patients, Without&nbsp;an&nbsp;MD", role: "Project Engineer", company: "St. Michael's Hospital",
      card: "images/card-st-michaels.png", banner: "images/Corridor.jpg", bannerSize: [1008, 756],
      subtitle: "A case study about how I set in motion a multi-million dollar project for one of Toronto's biggest hospitals.",
      meta: { company: "St. Michael's Hospital", roles: ["Project Engineer"], skills: ["Project Management", "Competitive Analysis", "Project Roadmapping"] },
      glance: { problem: "The 10-bed Palliative Care Unit had 6 beds in shared rooms, below the latest standards. The only plan on the table was a $120,000 refurnish.", did: "Pitched a deeper revamp, set the metrics, compared 3 options with a weighted decision matrix, gathered data from other Ontario hospitals and presented to Planning and executives.", result: "Recommended a $1.5 to 2 million Donnelly Wing renovation with private rooms. The donor was interested in giving more, and executives responded positively." } },
    { slug: "life-saving-speakers", title: "Saving Lives With Speakers", role: "Technology Consultant", company: "Arup",
      card: "images/card-arup.png", banner: "images/main-arup.jpg", bannerSize: [1024, 576],
      subtitle: "A case study about the underrated (but fire-rated) system that keeps millions of people alive when it matters most.",
      meta: { company: "Arup", roles: ["Technology Consultant"], skills: ["Stakeholder Management", "User Interviews", "Requirements Gathering", "System Calculations", "CAD - Revit/MicroStation"] },
      glance: { problem: "Toronto Pearson needed a public address system for new spaces that every passenger could hear and understand, including in a fire, on budget and around every other building service.", did: "Designed the speaker system with several Arup departments: layout pattern, spacing and speaker count, amplifier loading, and 3D coordination in Revit.", result: "Issued for construction and verified on site: an STI of 0.6, audible from every location, within the original budget, and coordinated with every service." } }
  ],

  // About page photo galleries (caption = the label shown on each photo)
  about: [
    { heading: "Sports", photos: [
      { src: "images/crops/ski.jpg", full: "images/ski.png", alt: "Nick Yu Skiing", caption: "Ski/Snowboard" },
      { src: "images/crops/basketball.jpg", full: "images/basketball.png", alt: "Nick Yu Playing Basketball", caption: "Basketball" },
      { src: "images/dragonboat.png", alt: "Nick Yu Paddling", caption: "Dragon Boat" },
      { src: "images/discus.png", alt: "Nick Yu Throwing a Discus", caption: "Discus Throw" } ] },
    { heading: "Photography", photos: [
      { src: "images/photo1.png", alt: "Photo of Financial District", caption: "Financial District" },
      { src: "images/photo5.png", alt: "Photo of Toronto City Hall", caption: "New City Hall" },
      { src: "images/travel4.png", alt: "One World Trade Center", caption: "One World Trade Center" },
      { src: "images/KoreanLanterns.png", alt: "Photo of Toronto City Hall", caption: "Lantern Festival" } ] },
    { heading: "Cooking", photos: [
      { src: "images/food1.png", alt: "Photo of Simmered Fish", caption: "Simmered Fish" },
      { src: "images/food2.png", alt: "Photo of Tteokbokki, JjaJang, and Rice Cake", caption: "Tteokbokki + JjaJang + Rice Cake" },
      { src: "images/food3.png", alt: "Photo of Spicy Bulgogi", caption: "Spicy Bulgogi" },
      { src: "images/food4.png", alt: "Photo of Braised Ribs", caption: "Braised Ribs" } ] },
    { heading: "Travelling", photos: [
      { src: "images/MtBatur.png", alt: "Mount Batur in Bali", caption: "Mount Batur" },
      { src: "images/CinqueTerre.png", alt: "Cinque Terre in Italy", caption: "Cinque Terre" },
      { src: "images/travel3.png", alt: "Phi Phi Islands", caption: "Phi Phi Islands" },
      { src: "images/Seoraksan.png", alt: "Seoraksan", caption: "Seoraksan" } ] }
  ],

  resume: {
    experience: [
      {
        company: "IBM", url: "https://www.ibm.com/analytics", dates: "Jun 2022 - Present",
        roles: [
          { title: "Lead Product Manager, Go-to-Market", dates: "Sep 2026 - Present", bullets: [
            "Drive go-to-market strategy for Cognos Analytics ($450M annual revenue), leading its repositioning and messaging for the agentic BI era",
            "Analyze annuity revenue and renewal trends, shaping expansion and retention plays for executive business reviews",
            "Built a business value framework and co-sell enablement used by thousands of sellers to position Cognos Analytics across the IBM portfolio"
          ]},
          { title: "Product Manager", dates: "Jan 2023 - Aug 2026", bullets: [
            "Led positioning, pricing, and packaging for the watsonx.data intelligence launch, generating $36M in its first year",
            "Created a new licensing metric and business model for a 50+ year old product, driving its most profitable quarter in history (+31% YoY revenue)",
            "Generated $51M in revenue by creating partnerships (OEM, Joint Marketing, Resell, Divestiture) with third-party executives",
            "Launched a support-extension process for Data &amp; AI products, generating $34M in subscription revenue and strengthening client relationships"
          ]},
          { title: "Associate Product Manager", dates: "Jun 2022 - Dec 2022", bullets: [
            "Guided long-term growth strategy for products generating $80M+ a year, using valuation and sensitivity analyses",
            "Grew SPSS Statistics monthly orders 19% by using funnel analysis to optimize the self-serve purchase flow",
            "Reallocated $15M in annual resources and ensured smooth client migration while sunsetting underperforming products",
            "Cut $10M in support-obligation exposure by restructuring legal agreements"
          ]}
        ]
      },
      { company: "Statflo", url: "https://www.statflo.com/", role: "Product Manager Intern", dates: "May 2021 - Aug 2021", bullets: [
        "Led discovery and delivery of inbound messaging for a sales campaign app, expanding the addressable client base 15%"
      ]},
      { company: "LCBO", url: "https://www.lcbo.com/content/lcbo/en/corporate-pages/about-LCBO.html", role: "Product Manager Intern", dates: "Jan 2021 - Apr 2021", bullets: [
        "Ran 15+ user interviews to refine an app that boosted operational efficiency 13% across 420 stores"
      ]},
      { company: "Cinchy", url: "https://cinchy.com/", role: "Product Manager Intern", dates: "May 2020 - Aug 2020", bullets: [
        "Managed security vulnerability detection and remediation, ensuring the data fabric platform achieved SOC 2 compliance"
      ]}
    ],
    sidebar: [
      { heading: "Achievements", items: [
        { title: "IBM Tech Award", text: "Top 1% of global employees" },
        { title: "Dragon Boat Canada", text: "2x world record holder<br>3x world champion" },
        { title: "MusicFest Canada", text: "Gold rank solo clarinetist" }
      ]},
      { heading: "Skills", items: [
        { title: "Research", text: "User &amp; market research, customer journey mapping, funnel analysis" },
        { title: "Strategy", text: "Go-to-market, pricing &amp; packaging, business valuation, product roadmaps" },
        { title: "Delivery", text: "Data analysis, agile &amp; scrum, prototyping &amp; wireframing" }
      ]},
      { heading: "Education", items: [
        { title: "University of Waterloo", sub: "Biomedical Engineering, BASc", text: "<a href=\"https://academic-calendar-archive.uwaterloo.ca/undergraduate-studies/2013-2014/page/ENG-Deans-Honours-List.html\" target=\"_blank\" rel=\"noopener\">Dean's Honours List</a><br><a href=\"https://academic-calendar-archive.uwaterloo.ca/undergraduate-studies/2023-2024/page/ENG-Computing-Option.html\" target=\"_blank\" rel=\"noopener\">Computing Engineering Option</a><br><a href=\"https://uwaterloo.ca/undergraduate-entrance-awards/awards/leslie-klein-engineering-entrance-scholarships\" target=\"_blank\" rel=\"noopener\">Leslie Klein</a> &amp; <a href=\"https://uwaterloo.ca/future-students/financing/scholarships/presidents-scholarships\" target=\"_blank\" rel=\"noopener\">President's</a> Scholarships" }
      ]},
      { heading: "Certifications", items: [
        { title: "McKinsey Product Academy", url: "https://www.credly.com/badges/e519ca09-4eab-47d3-b377-2ba82d271b7e/public_url", sub: "McKinsey &amp; Co" },
        { title: "Advanced Product Management", url: "https://www.credential.net/23d6b9d3-321c-42ca-84fc-a238e144427a", sub: "Product Faculty" }
      ]},
      { heading: "Publications", items: [
        { title: "Predicting Computer User Intent", url: "https://priorart.ip.com/IPCOM/000273208", text: "Preventing accidental keyboard inputs on incorrect windows" },
        { title: "Environmental Image Processing", url: "https://priorart.ip.com/IPCOM/000272286/Detection-of-Environmental-Discrepancies-Through-Aggregate-Image-Processing", text: "Detection of natural disasters via aggregate image processing" }
      ]}
    ]
  }
};
