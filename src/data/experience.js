const experience = [
  {
    company: "Amazon (Alexa)",
    linkLabel: "Developer site",
    position: "Software Development Engineer Intern",
    date: "May 2026 - Aug 2026",
    tech: "Java, AWS Lambda, DynamoDB, Amazon SQS, Amazon SNS, CloudWatch, IAM, AWS CDK",
    bulletPoints: [
      <>Owned the implementation of an Alexa feature from design through device testing. Achieved <b className="whitespace-nowrap">92%+ line coverage</b> with JUnit and Mockito.</>,
      <>Developed <b>Java</b> components coordinating distributed services, implementing DynamoDB-backed permission checks, input validation, and privacy-safe logging.</>,
      <>Authored technical design documents and evaluated architectural trade-offs with senior engineers through iterative design reviews.</>,
      <>Wrote unit and integration tests and verified the feature on physical devices.</>,
    ],
    link: "https://developer.amazon.com/en-US/alexa",
    image: `${process.env.PUBLIC_URL}/amazon_logo.jpg`,
  },
  {
    company: "Netverge Services",
    position: "Software Engineering Intern",
    date: "Apr 2025 - Aug 2025",
    tech: "Next.js, Django REST, PostgreSQL, Redis, Docker",
    bulletPoints: [
      <>Led development of an AI dashboard for <b>300+ organizations</b>. Cut manual tasks by <b>80%</b> by automating device monitoring, ticket creation, and incident resolution.</>,
      <>Consolidated REST API calls and cached responses in Next.js and Django to reduce page load times by <b>40%</b>.</>,
      <>Presented the platform to customers, partners, and investors at <b>Web Summit 2025</b>.</>,
    ],
    link: "https://netverge.com/",
    image: `${process.env.PUBLIC_URL}/netverge.png`,
  },
  {
    company: "UBC Visual Cognition Lab",
    position: "Software Developer · Volunteer",
    date: "Feb 2025 - Jan 2026",
    tech: "React, MongoDB, Tailwind",
    bulletPoints: [
      <>Rebuilt the lab’s website for accessibility and developed an <b>AI assistant</b> to help visitors explore its research.</>,
    ],
    link: "https://viscoglab.psych.ubc.ca/",
    image: `${process.env.PUBLIC_URL}/vcl_logo.png`,
  },
  {
    company: "MINT Design Team",
    position: "Software Engineer · Volunteer",
    date: "Jan 2025 - Apr 2026",
    tech: "React Native, Python, scikit-learn",
    bulletPoints: [
      <>Developed a <b>hands-free mobile interface</b> using <b>EEG signals</b> and <b>iOS Switch Control</b> for users with motor impairments.</>,
      <>Calibrated signals and classified on/off commands in real time using Python and scikit-learn.</>,
      <>Reviewed teammates’ pull requests for the design team.</>,
    ],
    link: "https://ubcmint.github.io/",
    image: `${process.env.PUBLIC_URL}/mint_logo.png`,
  },
];

export default experience;
