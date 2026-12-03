/* EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
   Art:   put pictures in the art folder, then use  src: "art/my-painting.png"
   Music: put songs in the music folder, then use   src: "music/my-song.mp3"
   Contacts: the telephone shows the links in  keys  below. */
window.CONTENT = {

  card: {
    name: "Ellie",
    role: "Web developer and artist",
    photo: "art/me.webp",               // empty shows the silhouette
    number: "0001",
    facts: [
      ["Based in", "A small desk by a big window"],
      ["Makes", "Pixel art, comics, short loops"],
      ["Tools", "Aseprite, Procreate, pencil"],
      ["Open to", "Commissions and collaborations"]
    ],
    about: "I enjoy drawing. I combine creativity with web development to bring my ideas to life. I work in both digital and analogue art, from sketchbook pages and ink to pixel art and painting apps. On the web side, I like building small, playful projects that feel personal and fun to use. Movies, fashion and everyday moments keep feeding me new ideas.",
    likes: ["Night walks", "Old handhelds", "Ferns", "Movies", "Fashion"]
  },

  // One artwork per journal page, in this order. Pages show only the picture;
  // title is used as its description for screen readers.
  journal: [
    { title: "Tiger",              when: "", medium: "",         src: "art/01-tiger.webp",              note: "" },
    { title: "Tigers and stars",   when: "", medium: "",         src: "art/02-tigers-and-stars.webp",   note: "" },
    { title: "Sketchbook faces",   when: "", medium: "",         src: "art/03-sketchbook-faces.webp",   note: "" },
    { title: "Pixel portrait",     when: "", medium: "",         src: "art/04-pixel-portrait.webp",     note: "" },
    { title: "Beetle",             when: "", medium: "",         src: "art/05-beetle.webp",             note: "" },
    { title: "Fish",               when: "", medium: "MS Paint", src: "art/06-fish.webp",               note: "" },
    { title: "Figure study",       when: "", medium: "",         src: "art/07-figure.webp",             note: "" },
    { title: "Folded sketchbook",  when: "", medium: "",         src: "art/08-folded-sketchbook.webp",  note: "" }
  ],

  // Leave src empty to use a built-in tune (there are three).
  music: [
    { title: "Rust Season",  artist: "", src: "" },
    { title: "Closing Time", artist: "", src: "" },
    { title: "Vine Line",    artist: "", src: "" }
  ],

  // Telephone contacts. Email links look like "mailto:you@example.com".
  keys: [
    { label: "Email",     hint: "shivaaanib@gmail.com", url: "mailto:shivaaanib@gmail.com" },
    { label: "Instagram", hint: "@shivaani._.b",        url: "https://www.instagram.com/shivaani._.b/" },
    { label: "LinkedIn",  hint: "Shivaani B",           url: "https://www.linkedin.com/in/shivaani-b-a1666a324/" }
  ]
};
