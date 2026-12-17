/**
 * Archive Data Store
 * Add new entries to each array to automatically render them on the corresponding pages.
 * Image paths are optional: when `image` is empty, an archival typographic placeholder is rendered.
 */
window.ARCHIVE_DATA = {
  interests: [
    {
      id: "INT-01",
      category: "cinema",
      categoryLabel: "Cinema",
      title: "Blade Runner 2049",
      creator: "Denis Villeneuve · 2017",
      aspect: "wide",
      image: "",
      note: "A study in scale, silence, and atmospheric light—minimalist sci-fi framing at its finest."
    },
    {
      id: "INT-02",
      category: "anime",
      categoryLabel: "Anime & Manga",
      title: "Ghost in the Shell",
      creator: "Mamoru Oshii · 1995",
      aspect: "portrait",
      image: "",
      note: "Hand-drawn cyberpunk architecture paired with quiet philosophical pacing."
    },
    {
      id: "INT-03",
      category: "music",
      categoryLabel: "Music",
      title: "Minecraft: Volume Alpha",
      creator: "C418 · Ambient / Electronic",
      aspect: "square",
      image: "",
      note: "Warm, nostalgic minimalism that pairs naturally with late-night coding and reading."
    },
    {
      id: "INT-04",
      category: "literature",
      categoryLabel: "Literature & Ideas",
      title: "The Design of Everyday Things",
      creator: "Don Norman · Design Thinking",
      aspect: "portrait",
      image: "",
      note: "A foundational reminder that clarity, affordance, and feedback matter more than decoration."
    },
    {
      id: "INT-05",
      category: "cinema",
      categoryLabel: "Cinema",
      title: "In the Mood for Love",
      creator: "Wong Kar-wai · 2000",
      aspect: "wide",
      image: "",
      note: "Every frame feels like a carefully composed memory—color, rhythm, and restraint."
    },
    {
      id: "INT-06",
      category: "anime",
      categoryLabel: "Anime & Manga",
      title: "Frieren: Beyond Journey's End",
      creator: "Kanehito Yamada · Manga / Anime",
      aspect: "portrait",
      image: "",
      note: "Reflective storytelling about time, memory, and the quiet moments after a journey."
    }
  ],

  projects: [
    {
      id: "PRJ-01",
      category: "web",
      categoryLabel: "Web",
      title: "Personal Digital Archive",
      year: "2026",
      summary: "This multi-page static archive built with vanilla HTML, CSS, and JavaScript to document interests, skills, and creations.",
      stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      image: "",
      repoUrl: "https://github.com/haozhanghaozhang3-wq/Elliot-Zhang",
      liveUrl: "index.html"
    },
    {
      id: "PRJ-02",
      category: "experiments",
      categoryLabel: "Experiments",
      title: "Minimalist CSS Grid Studies",
      year: "2026",
      summary: "Small layout experiments exploring editorial typography, responsive grids, and accessible dark-mode contrast.",
      stack: ["CSS Grid", "Flexbox", "Typography"],
      image: "",
      repoUrl: "https://github.com/haozhanghaozhang3-wq/Elliot-Zhang",
      liveUrl: ""
    }
  ],

  journal: [
    {
      id: "JRN-003",
      date: "2026-12-17",
      category: "learning",
      categoryLabel: "Learning",
      title: "Reframing a Portfolio into a Personal Archive",
      excerpt: "Why a static site doesn't need to look like a template resume—and how editorial structure helps organize both code and curiosity.",
      content: [
        "When starting out in web development, it is easy to treat a personal site as a list of buzzwords. Reshaping this project into a Personal Digital Archive feels much more honest.",
        "By separating structure (HTML), presentation (CSS), and behavior (JavaScript) without heavy frameworks, every layout decision becomes a hands-on lesson in fundamentals."
      ]
    },
    {
      id: "JRN-002",
      date: "2026-12-12",
      category: "film",
      categoryLabel: "Film",
      title: "Notes on Cinematic Negative Space",
      excerpt: "Observing how wide framing and restrained color palettes create tension without visual noise.",
      content: [
        "Great cinematography rarely fills every corner of the frame. Leaving room around a subject gives the viewer space to notice light, texture, and pacing.",
        "The same principle translates directly to interface design: generous whitespace and clear typographic hierarchy often communicate more than extra borders or shadows."
      ]
    },
    {
      id: "JRN-001",
      date: "2026-12-05",
      category: "thoughts",
      categoryLabel: "Thoughts",
      title: "Starting from the Fundamentals",
      excerpt: "Thoughts on connecting mechanical drawing discipline with front-end layout precision.",
      content: [
        "Mechanical drawing teaches respect for alignment, proportion, and clear specification. Even at a foundational level, that mindset carries over naturally into CSS grids and clean documentation."
      ]
    }
  ]
};
