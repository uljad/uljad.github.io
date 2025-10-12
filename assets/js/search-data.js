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
          description: "These are some projects I have worked on, also part of my Undergraduate portfolio.",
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
        },{id: "post-shkodra-elektronike-a-way-to-remember",
        
          title: "Shkodra Elektronike - A way to remember",
        
        description: "Describing a Musical Duo I Truly Respect",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/shkodra-elektronike/";
          
        },
      },{id: "post-the-myth-of-albanian-toughness-a-cultural-coping-mechanism",
        
          title: "The Myth of Albanian Toughness: A Cultural Coping Mechanism",
        
        description: "Describing why Albanians are not tough",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Tough/";
          
        },
      },{id: "post-simaku-and-the-order-of-the-audience",
        
          title: "Simaku and the Order of the Audience",
        
        description: "Describing that time a famous popstar ended up unhoused",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/Simaku/";
          
        },
      },{id: "post-the-rise-of-the-performative-audience",
        
          title: "The Rise of the Performative Audience",
        
        description: "Describing why people pretend to laugh",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/bad-comedy/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-llm-paper-accepted-at-icml-39-s-exait-workshop",
          title: 'LLM Paper accepted at ICML&amp;#39;s EXAIT Workshop',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/annoucement_exait/";
            },},{id: "news-started-internship-at-j-p-morgan-ai-research",
          title: 'Started Internship at J.P.Morgan AI Research',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/annoucement_jpm/";
            },},{id: "news-bioimpedance-paper-accepted-at-ieee-journal",
          title: 'Bioimpedance paper accepted at IEEE Journal',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/annoucement_tim/";
            },},{id: "news-paper-accepted-at-neurips-as-an-oral",
          title: 'Paper Accepted at NeurIPS as an Oral',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_1/";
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
