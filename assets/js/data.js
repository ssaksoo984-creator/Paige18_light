/* ==========================================================================
   Paige 18 Productions — works data
   Titles and loglines come from paige18productions.ca; credits and awards
   from the official posters. `year` is optional — when empty the card
   shows `status` instead. Projects without a poster show an "IMG" block.
   ========================================================================== */

window.PAIGE_WORKS = [
  {
    id: "the-officiant",
    title: "The Officiant",
    type: "series",
    year: "",
    runtime: "Web Series",
    tone: "blue",
    logline: "Marrying everyone, dating no one. Ryan makes a living celebrating happily-ever-afters, but his own love life is anything but picture-perfect.",
    synopsis: "A hopeless romantic with a wandering eye, a sharp tongue and a talent for disastrous dates, Ryan is determined to find Mr. Right. But between officiating weddings, dodging awkward encounters and falling for all the wrong men, finding love might just be his toughest job yet.",
    credits: {
      "Production": "Paige 18 Productions",
      "Directed by": "Rhonda Dent",
      "Produced by": "Rhonda Dent, Ryan Steele, Golanz Fakhari",
      "Starring": "Ryan Steele",
      "Cinematography": "Nicholas Tremblay"
    },
    status: "Paige 18 original",
    poster: "assets/img/works/the-officiant.jpg",
    preview: "", trailer: ""
  },
  {
    id: "songbird",
    title: "SongBird",
    type: "short",
    year: "",
    runtime: "Short Film",
    tone: "dark",
    logline: "After losing her father, a silent eight-year-old girl retreats into a world without words — until her dying grandmother's final song gives her the strength to step into the spotlight and find her voice again.",
    synopsis: "A short film about grief, family and the courage it takes to be heard. Winner of Best Short Film and Best Actress Short Film at the Sweden Film Awards 2026.",
    credits: {
      "Presented by": "49th Ave Productions",
      "Directed by": "Nicholas Tremblay",
      "Screenplay": "Rhonda Dent",
      "Produced by": "Rhonda Dent, Nicholas Tremblay, Sohta Suzuki",
      "Starring": "Poppy Darch, Rhonda Dent, Sasha Hayden, Carma Sacree",
      "Cinematography": "Mel Yerna",
      "Edited by": "Brayden Fraser",
      "Awards": "Best Short Film · Best Actress Short Film — Sweden Film Awards 2026"
    },
    status: "Award winner",
    poster: "assets/img/works/songbird.jpg",
    still: "assets/img/works/songbird-still.jpg",
    preview: "", trailer: ""
  },
  {
    id: "the-mirror",
    title: "The Mirror",
    type: "short",
    year: "",
    runtime: "Short Film",
    tone: "blue",
    logline: "Three women in a public bathroom share various stages of motherhood.",
    synopsis: "Every mother has her story. Winner of Best Director, Super Short Film at the Remember the Future World Film Festival in Cannes, with an Honorable Mention at CanadaShorts 2024.",
    credits: {
      "Presented by": "Langara College Film Arts",
      "Directed by": "Nicholas Tremblay",
      "Written by": "Rhonda Dent",
      "Produced by": "Nicholas Tremblay, Jenna Herdman, Rhonda Dent",
      "Starring": "Elliot Roberts, Kestyna Vander Gracht, Jessie J Howard, Poppy Darch",
      "Cinematography": "CJ Jensen",
      "Music": "Jamie Ramsay",
      "Awards": "Best Director, Super Short Film — World Film Festival in Cannes (Winner) · Honorable Mention — CanadaShorts 2024 · Official Selection — Student & Young Artists FEEDBACK Festival 2024"
    },
    status: "Award winner",
    poster: "assets/img/works/the-mirror.jpg",
    preview: "", trailer: ""
  },
  {
    id: "footprints",
    title: "Footprints",
    type: "feature",
    year: "",
    runtime: "Feature Film",
    tone: "ash",
    logline: "A feature-length Sasquatch adventure mystery set in the Pacific Northwest.",
    synopsis: "Rhonda Dent's feature-length Sasquatch adventure mystery, set among the forests of the Pacific Northwest. Currently in development.",
    credits: { "Format": "Feature Film", "Genre": "Adventure · Mystery", "Setting": "Pacific Northwest", "Status": "In development" },
    status: "In development",
    poster: "assets/img/works/footprints.jpg",
    preview: "", trailer: ""
  }
];

window.PAIGE_TYPES = { short: "Short Film", feature: "Feature Film", series: "Web Series", theatre: "Live Theatre", book: "Children's Book" };

/* Category pages (category.html?c=<key>) — which work types each one lists */
window.PAIGE_CATEGORIES = {
  "film": {
    title: "Film",
    types: ["short", "feature"],
    intro: "Short and feature films, from award-winning shorts to features in development."
  },
  "web-series": {
    title: "Web Series",
    types: ["series"],
    intro: "Character-driven series made for the screens people actually watch on."
  },
  "live-theatre": {
    title: "Live Theatre",
    types: ["theatre"],
    intro: "Original work for the stage, made for a room full of people."
  },
  "childrens-books": {
    title: "Children's Books",
    types: ["book"],
    intro: "Stories for young readers, written by Rhonda Dent."
  }
};
