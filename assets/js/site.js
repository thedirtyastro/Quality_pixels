// To add a film: put <slug>-720.webp and <slug>-1600.webp in assets/stills/ and add a line here.
const films = [
  { slug: "thiruchitrambalam", title: "Thiruchitrambalam", director: "Mithran Jawahar", cast: "Dhanush, Nithya Menen, Bharathiraja, Prakash Raj", music: "Anirudh Ravichander", w: 1455, h: 1091 },
  { slug: "vikram", title: "Vikram", director: "Lokesh Kanagaraj", cast: "Kamal Haasan, Vijay Sethupathi, Fahadh Faasil", music: "Anirudh Ravichander", w: 1455, h: 1091 },
  { slug: "sardar", title: "Sardar", director: "P. S. Mithran", cast: "Karthi, Raashii Khanna, Rajisha Vijayan", music: "G. V. Prakash Kumar", w: 800, h: 600 },
  { slug: "don", title: "Don", director: "Cibi Chakaravarthi", cast: "Sivakarthikeyan, Priyanka Arul Mohan, S. J. Suryah", music: "Anirudh Ravichander", w: 1600, h: 1200 },
  { slug: "prince", title: "Prince", director: "Anudeep K. V.", cast: "Sivakarthikeyan, Maria Ryaboshapka, Sathyaraj", music: "S. Thaman", w: 1200, h: 900 },
  { slug: "vendhu-thanindhathu-kaadu", title: "Vendhu Thanindhathu Kaadu", director: "Gautham Vasudev Menon", cast: "Silambarasan TR", music: "A. R. Rahman", w: 1067, h: 800 },
  { slug: "kaathuvaakula-rendu-kaadhal", title: "Kaathuvaakula Rendu Kaadhal", director: "Vignesh Shivan", cast: "Vijay Sethupathi, Nayanthara, Samantha", music: "Anirudh Ravichander", w: 1419, h: 1064 },
  { slug: "cobra", title: "Cobra", director: "R. Ajay Gnanamuthu", cast: "Vikram, Srinidhi Shetty, Irfan Pathan", music: "A. R. Rahman", w: 1200, h: 900 },
  { slug: "thunivu", title: "Thunivu", director: "H. Vinoth", cast: "Ajith Kumar, Manju Warrier, Samuthirakani", music: "Ghibran", w: 1066, h: 799 },
];

const path = (film, size) => `assets/stills/${film.slug}-${size}.webp`;
const credits = (film) => `Directed by ${film.director.replace(/\.$/, "")}. Music by ${film.music}.`;
const srcset = (film) => `${path(film, 720)} 720w, ${path(film, 1600)} ${film.w}w`;

const screen = document.querySelector("#screen");
const screenButton = document.querySelector(".screen");
const index = document.querySelector(".index");
const wall = document.querySelector(".wall");
const viewer = document.querySelector(".viewer");
const viewerImage = document.querySelector("#viewer-image");
const viewerTitle = document.querySelector("#viewer-title");
const viewerCredits = document.querySelector("#viewer-credits");
let current = films.findIndex((film) => film.slug === "don"); // the still shown first

function show(i) {
  current = i;
  screen.srcset = srcset(films[i]);
  screen.src = path(films[i], 1600);
  screen.alt = `Still from ${films[i].title}`;
  index.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
}

function open(i) {
  current = (i + films.length) % films.length;
  const film = films[current];
  viewerImage.src = path(film, 1600);
  viewerImage.width = film.w;
  viewerImage.height = film.h;
  viewerImage.alt = `Still from ${film.title}`;
  viewerTitle.textContent = film.title;
  viewerCredits.textContent = credits(film);
  if (!viewer.open) viewer.showModal();
}

films.forEach((film, i) => {
  const item = document.createElement("li");
  const pick = document.createElement("button");
  pick.type = "button";
  pick.textContent = film.title;
  pick.setAttribute("aria-pressed", String(i === current));
  pick.addEventListener("click", () => show(i));
  pick.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") show(i); });
  item.append(pick);
  index.append(item);

  const figure = document.createElement("figure");
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", `Open the ${film.title} still full size`);
  const img = new Image(film.w, film.h);
  img.loading = "lazy";
  img.sizes = "(min-width: 900px) 55vw, 100vw";
  img.srcset = srcset(film);
  img.src = path(film, 720);
  img.alt = `Still from ${film.title}`;
  button.append(img);
  button.addEventListener("click", () => open(i));

  const caption = document.createElement("figcaption");
  const h3 = document.createElement("h3");
  h3.textContent = film.title;
  const cast = document.createElement("p");
  cast.textContent = film.cast;
  const crew = document.createElement("p");
  crew.textContent = credits(film);
  caption.append(h3, cast, crew);
  figure.append(button, caption);
  wall.append(figure);
});

screenButton.addEventListener("click", () => open(current));
viewer.addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]");
  if (step) open(current + Number(step.dataset.step));
  else if (e.target.closest("[data-close]") || e.target === viewer) viewer.close();
});
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") open(current + 1);
  if (e.key === "ArrowLeft") open(current - 1);
});
