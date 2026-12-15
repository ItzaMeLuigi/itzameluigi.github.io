// Normal ball colours from oversatur8, paired with darker shades for light mode.
const ballColours = [
  ["#ff5865", "#c3223c"], // Volatile
  ["#ffaa7d", "#ae490e"], // Glide
  ["#eef27a", "#746b00"], // Micro
  ["#7fff67", "#297921"], // Slingshot
  ["#53f8cc", "#007563"], // Original
  ["#8eb0ff", "#315ec3"], // Titan
  ["#d0a1ff", "#883bc1"], // Flick
];

const [dark, light] = ballColours[Math.floor(Math.random() * ballColours.length)];
const brand = document.querySelector(".brand");
brand.style.setProperty("--ball-dark", dark);
brand.style.setProperty("--ball-light", light);
