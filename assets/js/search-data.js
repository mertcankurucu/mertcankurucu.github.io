// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "I study how to learn from imperfect data, with applications in generative modeling, time series forecasting, and control of physical systems.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Papers on generative models, robust learning, optimization, and control.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Mert Can Kurucu · Education, research experience, funding, and academic service.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },
    {
      id: "research-robust-generative-models",
      title: "Robust generative models",
      description: "Robust flow matching",
      section: "Research",
      handler: () => {
        window.location.href = "/research/#robust-generative-models";
      },
    },
  
    {
      id: "research-physical-systems",
      title: "Generative AI for physical systems",
      description: "Hessian-informed flow matching · Flexible molecular docking",
      section: "Research",
      handler: () => {
        window.location.href = "/research/#physical-systems";
      },
    },
  
    {
      id: "research-control",
      title: "Time series and control",
      description: "Reinforcement learning for seismic control · Quadcopter position control",
      section: "Research",
      handler: () => {
        window.location.href = "/research/#control";
      },
    },
  
    {
      id: "research-learning-theory",
      title: "Learning theory and optimization",
      description: "Adaptive robust loss functions · Classification with noisy labels",
      section: "Research",
      handler: () => {
        window.location.href = "/research/#learning-theory";
      },
    },
  {id: "news-our-paper-when-fractional-calculus-meets-robust-learning-adaptive-robust-loss-functions-was-published-in-knowledge-based-systems",
          title: 'Our paper When fractional calculus meets robust learning: Adaptive robust loss functions was...',
          description: "",
          section: "News",
          handler: () => {window.location.href = "/news/#kbs_paper";},
        },{id: "news-our-paper-hessian-informed-flow-matching-was-accepted-to-iclr-2027",
          title: 'Our paper Hessian-Informed Flow Matching was accepted to ICLR 2027.',
          description: "",
          section: "News",
          handler: () => {window.location.href = "/news/#hessian_flow_matching";},
        },{id: "news-completed-my-ph-d-in-control-and-automation-engineering-at-istanbul-technical-university",
          title: 'Completed my Ph.D. in Control and Automation Engineering at Istanbul Technical University.',
          description: "",
          section: "News",
          handler: () => {window.location.href = "/news/#phd_completed";},
        },{id: "news-our-paper-robust-flow-matching-under-target-corruption-and-label-noise-was-accepted-to-neurips-2026",
          title: 'Our paper Robust Flow Matching under Target Corruption and Label Noise was accepted...',
          description: "",
          section: "News",
          handler: () => {window.location.href = "/news/#robust_flow_matching";},
        },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%75%72%75%63%75%6D@%69%74%75.%65%64%75.%74%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mertcankurucu", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=JFJ7UVkAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/mertcankurucu", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
