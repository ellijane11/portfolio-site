/* EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
   Art:   put pictures in the art folder, then use  src: "art/my-painting.png"
   Music: put songs in the music folder, then use   src: "music/my-song.mp3"
   Set sample to false once the details are yours, and the sample notes disappear. */
window.CONTENT = {
  sample: true,

  card: {
    name: "Your Name",
    role: "Artist and illustrator",
    photo: "",                          // e.g. "art/me.jpg" (empty shows the silhouette)
    number: "0001",
    facts: [
      ["Based in", "A small desk by a big window"],
      ["Makes", "Pixel art, comics, short loops"],
      ["Tools", "Aseprite, Procreate, pencil"],
      ["Open to", "Commissions and collaborations"]
    ],
    about: "I draw quiet places: shops after closing, machines left running, gardens that took the building back. This card has the short version. The journal has the rest.",
    likes: ["Night walks", "Old handhelds", "Ferns", "Vending machine coffee"]
  },

  // One artwork per journal page, in this order. title / medium / when / note are optional
  // captions shown under each picture; leave them "" to show nothing.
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

  // Leave src empty to keep a built-in sample tune (there are three).
  music: [
    { title: "Rust Season",  artist: "Sample tune", src: "" },
    { title: "Closing Time", artist: "Sample tune", src: "" },
    { title: "Vine Line",    artist: "Sample tune", src: "" }
  ],

  // Add a url and the key starts working. Email looks like "mailto:you@example.com".
  keys: [
    { label: "Email",     hint: "Write to me",         url: "" },
    { label: "Instagram", hint: "New drawings",        url: "" },
    { label: "Shop",      hint: "Prints and stickers", url: "" }
  ]
};
