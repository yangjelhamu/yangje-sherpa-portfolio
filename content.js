// Edit this file to personalize your portfolio.
const portfolio = {
  firstName: "Yangje",
  lastName: "Sherpa",
  role: "Creative digital marketing specialist",
  headline: ["Creative thinking.", "Measurable growth."],
  intro: "I’m Yangje Sherpa, a data-driven digital marketer turning audience insights into creative content and campaigns. I bring 3+ years of experience in storytelling, social strategy, and digital growth.",
  about: [
    "I’m a data-driven digital marketer with 3+ years of experience in brand storytelling, content strategy, and digital growth. I combine creative direction with performance insights to shape relevant campaigns and refine their execution.",
    "My experience spans music, entertainment, and media, including work with live venues, independent record labels, and local publishers. I adapt messaging to each audience while protecting a consistent brand voice.",
    "I bring this audience-first approach to brands across industries, from campaign discovery and planning through content production and optimization. I’m interested in creating work that builds recognition, earns engagement, and supports measurable growth."
  ],
  highlights: [
    {value: "3+", label: "Years in digital marketing"},
    {value: "752K", label: "Accounts reached · Jazz Alley campaign"},
    {value: "937K", label: "Views · DubSea content"}
  ],
  expertise: [
    {title: "Campaign strategy", description: "Develop and execute digital marketing strategies shaped by audience insights, brand objectives, and performance."},
    {title: "Content & storytelling", description: "Create social and editorial content that adapts the message to each audience while keeping the brand voice consistent."},
    {title: "Audience development", description: "Manage social channels and build audience relationships through relevant content, engagement, and performance insights."}
  ],
  skills: ["Digital marketing strategy", "Campaign planning & execution", "Brand positioning", "Creative direction", "Copywriting & editorial writing", "Social media planning", "Email marketing", "Paid ad strategy", "Short-form video", "Photography & videography", "Graphic content development", "Audience development"],
  tools: [
    {title: "Creative", items: "DaVinci Resolve · CapCut"},
    {title: "Scheduling", items: "Loomly · Metricool"},
    {title: "Analytics", items: "YouTube Analytics · Meta Business Suite"},
    {title: "Organization", items: "Google Sheets · Excel"},
    {title: "Platforms", items: "Instagram · TikTok · YouTube · Facebook · Spotify · Apple Music · TIDAL"}
  ],
  process: [
    {title: "Discovery", description: "Clarify brand goals, audience, and voice."},
    {title: "Research", description: "Review competitors, keywords, and audience insights."},
    {title: "Planning", description: "Build the editorial calendar and campaign schedule."},
    {title: "Execution", description: "Produce content and coordinate the launch."},
    {title: "Optimization", description: "Review performance and refine the approach."}
  ],
  email: "sherps.yan@gmail.com",
  socialAccounts: [
    {
      name: "Dimitriou’s Jazz Alley",
      role: "Social Media Assistant",
      handle: "@jazzalley",
      url: "https://www.instagram.com/jazzalley/",
      description: "Created promotional social content, supported concert campaigns and helped launch the venue’s TikTok account.",
      posts: []
    },
    {
      name: "Jazz Is Dead",
      role: "Digital content & audience development",
      handle: "@jazzisdead",
      url: "https://www.instagram.com/jazzisdead/",
      description: "Developed platform-specific content, archival storytelling and release promotion for the independent label.",
      posts: []
    }
  ],
  projects: [
    {
      title: "Kenny G at Jazz Alley",
      featured: true,
      category: "Social campaign · Live entertainment",
      image: "assets/jazz-alley.svg",
      description: "Promoted Kenny G’s New Year’s Eve performances at Dimitriou’s Jazz Alley through original video and short-form social storytelling. I developed and edited promotional content, including Instagram Reels and artist interviews, to build awareness and encourage ticket sales.",
      tags: ["Campaign development", "Video production", "Artist interviews", "Instagram Reels"],
      results: [
        {value: "752,135", label: "Accounts reached"},
        {value: "51,019", label: "Likes"},
        {value: "4,997", label: "Shares"},
        {value: "292+", label: "New followers"}
      ],
      note: "Reported campaign results. I also contributed to growing Jazz Alley’s overall social following by more than 5,000."
    },
    {
      title: "DubSea",
      featured: true,
      category: "Editorial & social · Digital media",
      image: "assets/dubsea.svg",
      description: "Created social content and researched and wrote editorial stories about Seattle’s local music community. I managed editorial calendars and coordinated publishing across the news and music pages, helping bring emerging artists and community stories to digital audiences.",
      tags: ["Editorial writing", "Content calendars", "Social media", "Community storytelling"],
      results: [
        {value: "937,207", label: "Views"},
        {value: "74,987", label: "Likes"},
        {value: "13,497", label: "Shares"},
        {value: "405+", label: "New followers"}
      ],
      note: "Results reported in the portfolio for DubSea content."
    },
    {
      title: "Jazz Is Dead",
      featured: false,
      category: "Content strategy · Independent label",
      image: "assets/jazz-is-dead.svg",
      description: "Develop and execute digital content strategies for an independent record label. My work includes archival storytelling, YouTube Shorts, release promotion, playlist curation, platform-specific copy, and content calendars across social and streaming platforms.",
      tags: ["Content strategy", "Archival storytelling", "Playlist curation", "Release promotion"],
      results: []
    },
    {
      title: "Skirball Sunset Concerts",
      featured: false,
      category: "Campaign planning · Cultural programming",
      image: "assets/sunset.svg",
      description: "Supported digital promotion for the 29th annual Sunset Concerts series in 2026. I helped develop social content, organize performance dates and deliverables, and maintain a master calendar alongside regular Jazz Is Dead programming.",
      tags: ["Campaign coordination", "Social promotion", "Editorial scheduling", "Content planning"],
      results: []
    }
  ],
  // Add a local "src" to play a video directly. Without one, a linked case study is shown.
  videos: [
    {
      title: "Kenny G at Jazz Alley",
      description: "Short-form promotional videos and artist interviews for the New Year's Eve campaign.",
      poster: "assets/jazz-alley.svg",
      projectTitle: "Kenny G at Jazz Alley"
    }
  ],
  photography: [
    {image: "assets/photo-01.jpg", title: "Guitar on stage"},
    {image: "assets/photo-02.jpg", title: "Vocal spotlight"},
    {image: "assets/photo-03.jpg", title: "Guitar performance"},
    {image: "assets/photo-04.jpg", title: "Crowd moment"},
    {image: "assets/photo-05.jpg", title: "Brass ensemble"},
    {image: "assets/photo-06.jpg", title: "Saxophone performance"}
  ],
  // Editorial gallery uses the supplied originals in place of the PDF crops.
  studioPhotography: [
    {image: "assets/studio-photo-04.jpg", title: "Guitar on stage", alt: "Guitarist raising a hand during a live performance"},
    {image: "assets/studio-photo-06.jpg", title: "Vocal spotlight", alt: "Singer holding a microphone under colorful stage lights"},
    {image: "assets/studio-photo-05.jpg", title: "Guitar performance", alt: "Guitarist in a red suit performing in front of an audience"},
    {image: "assets/studio-photo-02.jpg", title: "Crowd moment", alt: "Audience raising their hands during a performance"},
    {image: "assets/studio-photo-08.jpg", title: "Brass ensemble", alt: "Jazz ensemble with trumpet, saxophone, bass and drums"},
    {image: "assets/studio-photo-01.jpg", title: "Trombone on stage", alt: "Trombone player beside other musicians on stage"},
    {image: "assets/studio-photo-03.jpg", title: "Band performance", alt: "Musicians playing together on a dark stage"},
    {image: "assets/studio-photo-07.jpg", title: "Bass and vocals", alt: "Bassist singing into a microphone under purple lighting"},
    {image: "assets/photo-06.jpg", title: "Saxophone performance", alt: "Two saxophone players on stage"}
  ]
};
