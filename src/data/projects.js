const projects = [
  {
    name: "Silent Team Chess",
    featured: true,
    date: "Dec 2026",
    linkLabel: "Play",
    demo: "https://youtu.be/0NORjcfAy0o",
    tech: "React, Node.js, Socket.IO, Stockfish, OpenAI",
    link: "https://silent-team-chess.netlify.app",
    github: "https://github.com/milad-mehri/silent-team-chess",
    image: "/silent-team-chess.svg",
    bulletPoints: [
      <>Teammates share a clock and control different pieces. I built the server to accept only the first legal move and covered concurrent moves, timeouts, and API failures in <b>36 automated tests</b>.</>,
      "The server checks the turn number and piece ownership, rejects late moves, and cancels pending AI requests when the turn ends.",
      "Stockfish or independent OpenAI agents play unclaimed pieces. Spectators can follow bot decisions and replay the match.",
    ],
  },
  {
    name: "Pinpoint",
    link: "/#/pinpoint",
    linkLabel: "Archive",
    featured: true,
    date: "Nov 2025",
    tech: "Next.js, Node.js, Tailwind CSS, Supabase",
    bulletPoints: [
      <>A daily puzzle game that reached over <b>1 million visitors</b> across <b>168 countries</b>. Players could create and share their own puzzles.</>,
    ],

    image: `${process.env.PUBLIC_URL}/pinpoint.png`,
  },
  {
    name: "ThenStep",
    linkLabel: "Demo",
    featured: true,
    date: "Jan 2025",
    tech: "Next.js, Bun, OpenStreetMap, Google Maps API, Puppeteer",
    bulletPoints: [
      "Built a map that lets people ask for scenic or eco-friendly routes in plain English.",
      "Integrated OpenStreetMap and Google Maps API for dynamic and interactive mapping.",
      "Scraped local data with Puppeteer to enhance route variety and community-focused features.",
    ],
    github: "https://github.com/milad-mehri/thenstep",
    video: "https://www.youtube.com/embed/mIPAovu09cM",
    link: "https://www.youtube.com/watch?v=mIPAovu09cM",
    image:  `${process.env.PUBLIC_URL}/thenstep.png`,
  },
  {
    name: "Bongo, Discord Bot",
    featured: true,
    date: "Oct 2023",
    link: false,
    tech: "Discord.js, Node.js, MongoDB",
    bulletPoints: [
      <>Built and ran a Discord economy game that reached <b>200,000+ monthly active users</b> before it was retired.</>,
    ],
    github: "https://github.com/milad-mehri/bongo",
    image: `${process.env.PUBLIC_URL}/bongo.png`,
  },
  {
    name: "UBC Talks",
    tech: "TypeScript, Next.js, Supabase, Google, Tailwind CSS",
    bulletPoints: [
      "Built a UBC course forum with Google sign-in, pinned course channels, and voting on posts.",
    ],
    github: "https://github.com/alantensor/ubc-talks",
    image: `${process.env.PUBLIC_URL}/ubctalks.png`,
  },
  {
    name: "NBA Career Length Predictor",
    link: "/nba-career-length-predictor/",
    tech: "Scikit-learn, HTML, CSS, JS",
    bulletPoints: [
      "Trained a scikit-learn model to estimate NBA career length from player statistics and published an interactive predictor.",
    ],
    github: "https://github.com/milad-mehri/nba-career-length-predictor",
    image: `${process.env.PUBLIC_URL}/2544.png`,
  },
  {
    name: "SEO Snap",
    link: "https://seo-snap.vercel.app/",
    tech: "Next.js, Node.js, Tailwind CSS, Web Scraping",
    bulletPoints: [
      "Built a site audit tool that scans web pages and suggests search visibility improvements. About 100 people used it in its first month.",
    ],
    github: "https://github.com/milad-mehri/seo-snap",
    image: `${process.env.PUBLIC_URL}/SEO.png`,
  },
  {
    name: "Schedular, Power Up Hacks",
    link: "https://devpost.com/software/schedular",
    tech: "Node.js, EJS, CSS, HTML, Express.js, Twilio, bcrypt, MongoDB",
    bulletPoints: [
      "Won Most Creative Use of Twilio at MLH Power Up Hacks for an interview scheduler that sends reminders by text.",
    ],
    github: "https://github.com/milad-mehri/Schedular",
    image: `${process.env.PUBLIC_URL}/mlh.png`,
  },
  {
    name: "Shift, Chat Room",
    link: false,
    tech: "EJS, CSS, HTML, JS, Express.js, Node.js, MongoDB, Socket.io",
    bulletPoints: [
      "Built temporary chat rooms with Socket.IO and MongoDB. People join with a 10-digit code, and messages expire after 24 hours.",
    ],
    github: "https://github.com/milad-mehri/shift",
    image: `${process.env.PUBLIC_URL}/shift.png`,
  },
  {
    name: "RegexTester",
    link: "/RegexTester",
    tech: "HTML, CSS, JS",
    bulletPoints: [
      "Built a browser tool that highlights text matching a regular expression as you type.",
    ],
    github: "https://github.com/milad-mehri/RegexTester",
    image: `${process.env.PUBLIC_URL}/rtlogo.png`,
  },
];

export default projects;
