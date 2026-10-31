// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "List of papers I have worked on",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "This is my CV, you can download a more succinct PDF as well.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "These are some projects I have worked on.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-evolving-many-worlds-open-ended-discovery-with-cellular-automata",
        
          title: 'Evolving Many Worlds: Open-Ended Discovery with Cellular Automata <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "An overview of how our novelty-driven population-based training sustains emergent, lifelike dynamics in a differentiable substrate.",
        section: "Posts",
        handler: () => {
          
            window.open("https://pbt-nca.github.io/", "_blank");
          
        },
      },{id: "post-intent-factored-generation-best-way-to-use-your-llm",
        
          title: 'Intent Factored Generation: Best way to use your LLM <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "A short overview of our Intent Factored Generation paper and why it helps produce diverse, coherent LLM outputs.",
        section: "Posts",
        handler: () => {
          
            window.open("https://ifg-llm.github.io/", "_blank");
          
        },
      },{id: "post-shkodra-elektronike-a-way-to-remember",
        
          title: "Shkodra Elektronike - A way to remember",
        
        description: "Describing a Musical Duo I Truly Respect",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/shkodra-elektronike/";
          
        },
      },{id: "post-the-rise-of-the-performative-audience",
        
          title: "The Rise of the Performative Audience",
        
        description: "Describing why people pretend to laugh",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/bad-comedy/";
          
        },
      },{id: "news-ifg-accepted-at-icml-39-s-exait-workshop",
          title: 'IFG accepted at ICML&amp;#39;s EXAIT Workshop',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_exait/";
            },},{id: "news-started-internship-at-j-p-morgan-ai-research",
          title: 'Started Internship at J.P.Morgan AI Research',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_jpm/";
            },},{id: "news-electronics-paper-accepted-at-ieee-journal-on-instrumentation",
          title: 'Electronics paper accepted at IEEE Journal on Instrumentation',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_tim/";
            },},{id: "news-reinforcement-learning-paper-accepted-at-neurips-as-an-oral",
          title: 'Reinforcement Learning paper accepted at NeurIPS as an Oral',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_1/";
            },},{id: "news-review-paper-accepted-at-the-journal-of-clinical-medicine",
          title: 'Review paper accepted at the Journal of Clinical Medicine',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_jcm/";
            },},{id: "news-attended-neurips-2025-oral-amp-poster-live",
          title: 'Attended NeurIPS 2025 — Oral &amp;amp; Poster live',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_neurips2025/";
            },},{id: "news-released-the-pbt-nca-framework-for-evolving-many-worlds",
          title: 'Released the PBT-NCA framework for Evolving Many Worlds',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_released_pbtnca/";
            },},{id: "news-two-papers-accepted-to-icml-2026-in-korea",
          title: 'Two papers accepted to ICML 2026 in Korea',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_icml2026/";
            },},{id: "news-two-papers-accepted-to-rlc-2026-in-montreal",
          title: 'Two papers accepted to RLC 2026 in Montreal',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_rlc2026/";
            },},{id: "news-recognized-as-an-icml-2026-top-reviewer",
          title: 'Recognized as an ICML 2026 Top Reviewer',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_icml2026_silver_reviewer/";
            },},{id: "news-evolving-many-worlds-accepted-to-alife-2026-as-oral",
          title: 'Evolving Many Worlds accepted to ALife 2026 as Oral',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_alife2026/";
            },},{id: "news-one-paper-accepted-at-neurips-2026",
          title: 'One paper accepted at NeurIPS 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_neurips2026/";
            },},{id: "projects-hardware-design-and-power-analysis-attack-of-aes",
          title: 'Hardware Design and Power Analysis Attack of AES',
          description: "Breaking AES encryption through side-channel vulnerability analysis using Correlation Power Analysis (CPA) attacks",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aes_power_analysis/";
            },},{id: "projects-cellular-resource-allocation",
          title: 'Cellular Resource Allocation',
          description: "Mathematical model of cellular resource allocation between growth and production using coupled differential equations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cellular_resource_allocation/";
            },},{id: "projects-heart-rate-measurement-pcb",
          title: 'Heart Rate Measurement PCB',
          description: "ECG device implementation with instrumentation amplifier and active band-pass filter for heart rate monitoring",
          section: "Projects",handler: () => {
              window.location.href = "/projects/heart_rate_pcb/";
            },},{id: "projects-explore-mars-competition",
          title: 'Explore Mars Competition',
          description: "Theoretical model of Molten Salt Reactor with ANSYS Fluent simulation for Mars exploration aircraft",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mars_exploration/";
            },},{id: "projects-multi-robot-simulation-framework",
          title: 'Multi-Robot Simulation Framework',
          description: "Framework bridging mobile printing robots and realistic material simulations with particle-based viscoelastic fluid simulation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/multi_robot_simulation/";
            },},{id: "projects-analysis-of-mathematical-models-for-neuronal-spiking",
          title: 'Analysis of Mathematical Models for Neuronal Spiking',
          description: "Mathematical modeling of electrophysiological phenomena and neural spikes using Hodgkin-Huxley and Van der Pol oscillator models",
          section: "Projects",handler: () => {
              window.location.href = "/projects/neural_spiking_models/";
            },},{id: "projects-the-pressure-is-on-you",
          title: 'The Pressure is on You',
          description: "Semiautomated blood pressure and heart rate measuring device with real-time data visualization",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pressure_monitor/";
            },},{id: "projects-volatect-igem-2019",
          title: 'Volatect - iGEM 2019',
          description: "Point of care diagnostics device for epidemic-prone diseases using DETECTR technique with microfluidic chip",
          section: "Projects",handler: () => {
              window.location.href = "/projects/volatect_igem/";
            },},{id: "projects-wefxbo",
          title: 'WeFxBo',
          description: "InMoov open source 3D printed robotic arm with Leap Motion hand gesture control",
          section: "Projects",handler: () => {
              window.location.href = "/projects/wefxbo_robotic_arm/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%75%6C%6A%61%64.%62%65%72%64%69%63%61@%65%6E%67.%6F%78.%61%63.%75%6B", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/uljad", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/uljad", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Hha-A2UAAAAJ&hl", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/uljadb99", "_blank");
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
