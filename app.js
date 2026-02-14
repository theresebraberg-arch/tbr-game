/* =========================
   Utmaningar (fokus: välja nästa bok)
========================= */
const baseChallenges = [
  "TBR Jar",
  "TBR Jar (blind draw)",
  "TBR Jar (no take backs 😈)",
  "TBR Jar (dramatic reveal 😂)",
  "TBR Jar (double draw: dra två, läs första)",
  "TBR Jar (lucky draw: dra tre, välj en)",

  "Välj en thriller",
  "Välj en romantasy",
  "Välj en fantasy",
  "Välj en romance",
  "Välj YA",
  "Välj cozy/feelgood",
  "Välj dark academia vibes",
  "Välj skräck/mörk bok",
  "Välj sci-fi",
  "Välj historisk fiction",

  "Välj enemies to lovers",
  "Välj friends to lovers",
  "Välj rivals-to-lovers",
  "Välj grumpy x sunshine",
  "Välj slow burn",
  "Välj found family",
  "Välj morally grey huvudkaraktär",
  "Välj “academy/school”-vibes",
  "Välj “heist/crew/mission”-vibes",
  "Välj “vibes > plot”",

  "Äldsta boken i din TBR",
  "Nyaste bokköpet",
  "Bok du glömt att du äger",
  "Bok med snyggast omslag",
  "Bok med rosa på omslaget",
  "Bok med lila på omslaget",
  "Bok med blommor på omslaget",
  "Bok med ett djur på omslaget",
  "Bok med guld/glitter vibes på omslaget",
  "Bok med ett ord i titeln",
  "Bok med ett namn i titeln",
  "Slumpa från hyllan (blunda + peka)",
  "Räkna 10 böcker in → ta den",
  "Välj boken du tror blir 5⭐",
  "Välj en du alltid skjuter upp",

  "Välj en fristående bok (standalone)",
  "Starta en ny serie (bok 1)",
  "Fortsätt en serie du påbörjat",
  "Välj nästa bok i en serie du redan älskar",
  "Välj en duologi-start",
  "Välj en trilogi-start",

  "Välj en hypead BookTok-bok (som du äger)",
  "Välj en bok du sett 3+ gånger på TikTok/IG",
  "Välj en bok känd för plot twist",
  "Välj en bok känd för chemistry",
  "Välj en bok känd för worldbuilding",

  "Välj helt fritt (joker)",
  "Dra två alternativ och välj den som känns mest rätt",
  "Om du tvekar: välj den du tänker på först",
  "Välj den bok som matchar din mood idag",
  "Välj den som har kortast titel (lol)",
  "Välj den som har snyggast rygg i hyllan"
];

const extraChallenges = [
  "Välj en bok med 1 POV",
  "Välj en bok med flera POV",
  "Välj en bok med “mystery element”",
  "Välj en bok med “quest/adventure”",
  "Välj en bok med stark female main character",
  "Välj en bok som känns som “autumn vibes”",
  "Välj en bok som känns som “winter vibes”",
  "Välj en bok som känns som “spring vibes”",
  "Välj en bok som känns som “summer vibes”",
  "Välj en bok som är mer action än romance",
  "Välj en bok som är mer romance än action",
  "Välj en bok du köpt pga omslag",
  "Välj en bok som ligger närmast dig just nu",
  "Välj en bok du vill ‘sluka’",
  "Välj en bok du vill ‘mysläsa’",
  "Välj en bok du vill bli överraskad av",
  "Välj en bok du tror blir en ny favorit",
  "Välj en bok som känns lite ‘random’"
];

const challenges = [...baseChallenges, ...extraChallenges];

/* =========================
   TBR Jar – böcker (utan dina redan lästa)
========================= */
const tbrJarBooks = [
  "A Court of Thorns and Roses – Sarah J. Maas",
  "A Court of Mist and Fury – Sarah J. Maas",
  "A Court of Wings and Ruin – Sarah J. Maas",
  "A Court of Silver Flames – Sarah J. Maas",
  "Throne of Glass – Sarah J. Maas",
  "Heir of Fire – Sarah J. Maas",
  "Queen of Shadows – Sarah J. Maas",
  "Kingdom of Ash – Sarah J. Maas",
  "House of Earth and Blood – Sarah J. Maas",
  "House of Sky and Breath – Sarah J. Maas",

  "The Cruel Prince – Holly Black",
  "The Wicked King – Holly Black",
  "The Queen of Nothing – Holly Black",

  "Divine Rivals – Rebecca Ross",
  "Ruthless Vows – Rebecca Ross",

  "Powerless – Lauren Roberts",
  "Reckless – Lauren Roberts",

  "The Serpent and the Wings of Night – Carissa Broadbent",
  "The Ashes and the Star-Cursed King – Carissa Broadbent",
  "Daughter of No Worlds – Carissa Broadbent",

  "One Dark Window – Rachel Gillig",
  "Two Twisted Crowns – Rachel Gillig",

  "Belladonna – Adalyn Grace",
  "Foxglove – Adalyn Grace",
  "Wisteria – Adalyn Grace",

  "Lightlark – Alex Aster",
  "Nightbane – Alex Aster",

  "Once Upon a Broken Heart – Stephanie Garber",
  "The Ballad of Never After – Stephanie Garber",
  "A Curse for True Love – Stephanie Garber",

  "The Inheritance Games – Jennifer Lynn Barnes",
  "A Good Girl’s Guide to Murder – Holly Jackson",

  "Beach Read – Emily Henry",
  "Book Lovers – Emily Henry",
  "Happy Place – Emily Henry",

  "The Atlas Six – Olivie Blake",
  "Ninth House – Leigh Bardugo",

  "The Song of Achilles – Madeline Miller",
  "Circe – Madeline Miller",

  "Babel – R. F. Kuang",
  "Yellowface – R. F. Kuang",

  "The Midnight Library – Matt Haig",
  "Tomorrow, and Tomorrow, and Tomorrow – Gabrielle Zevin",
  "The Night Circus – Erin Morgenstern",
  "The Invisible Life of Addie LaRue – V. E. Schwab",
  "Mexican Gothic – Silvia Moreno-Garcia",

  "The Housemaid – Freida McFadden",
  "The Housemaid’s Secret – Freida McFadden",

  "Shatter Me – Tahereh Mafi",
  "Ett litet liv – Hanya Yanagihara"
];

/* =========================
   UI / Logic
========================= */
const boardEl = document.getElementById("board");
const logEl = document.getElementById("log");
const drawCountEl = document.getElementById("drawCount");
const remainingEl = document.getElementById("remaining");
const lastTextEl = document.getElementById("lastText");
const noRepeatsEl = document.getElementById("noRepeats");

const modalWrap = document.getElementById("modalWrap");
const modalEmoji = document.getElementById("modalEmoji");
const modalText = document.getElementById("modalText");
const modalSub = document.getElementById("modalSub");

const postitWrap = document.getElementById("postitWrap");
const postitBook = document.getElementById("postitBook");

const confettiLayer = document.getElementById("confetti");

let drawCount = 0;
let lastPickedText = "";
let activeIndex = null;

let boardOrder = [];
let pool = [];

function shuffle(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i+1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function emojiFor(text){
  const t = text.toLowerCase();
  if (t.includes("tbr jar")) return "🫙";
  if (t.includes("thriller")) return "🔪";
  if (t.includes("romantasy")) return "🐉";
  if (t.includes("fantasy")) return "✨";
  if (t.includes("romance")) return "💞";
  if (t.includes("ya")) return "🎒";
  if (t.includes("cozy")) return "☕";
  if (t.includes("dark academia")) return "🖋️";
  if (t.includes("skräck") || t.includes("mörk")) return "🕯️";
  if (t.includes("sci-fi")) return "🪐";
  if (t.includes("historisk")) return "🏛️";
  if (t.includes("joker")) return "🃏";
  if (t.includes("omslag")) return "🎀";
  if (t.includes("serie")) return "📚";
  if (t.includes("tiktok") || t.includes("booktok") || t.includes("hype")) return "📱";
  return "💗";
}

function log(line){
  const now = new Date().toLocaleString("sv-SE");
  logEl.textContent = `[${now}] ${line}\n` + logEl.textContent;
}

function popConfetti(){
  const colors = ["#ff8fdc","#b993ff","#ffd1ee","#d9c7ff","#cfe8ff","#c8ffe8","#ffe1a6"];
  for(let i=0;i<26;i++){
    const d=document.createElement("div");
    d.className="confetti";
    d.style.left=(10 + Math.random()*80) + "vw";
    d.style.top=(-20 - Math.random()*60) + "px";
    d.style.background=colors[Math.floor(Math.random()*colors.length)];
    d.style.animationDuration=(700+Math.random()*600)+"ms";
    d.style.width=(8+Math.random()*8)+"px";
    d.style.height=(10+Math.random()*12)+"px";
    confettiLayer.appendChild(d);
    setTimeout(()=>d.remove(), 1500);
  }
}

function showModal(text, subText){
  postitWrap.style.display = "none";
  modalEmoji.textContent = emojiFor(text);
  modalText.textContent = text;
  modalSub.textContent = subText || "";
  modalWrap.style.display = "flex";
}

function showJarPostit(book){
  modalEmoji.textContent = "🫙";
  modalText.textContent = "TBR Jar";
  modalSub.textContent = "Du drog en bok! 💗";
  postitBook.textContent = book;
  postitWrap.style.display = "flex";
  modalWrap.style.display = "flex";
}

function closeModal(){
  modalWrap.style.display = "none";
}

function resetBoardOrder(){
  boardOrder = challenges.map((_,i)=>i);
  shuffle(boardOrder);
  resetPool();
  renderBoard();
}

function resetPool(){
  pool = boardOrder.map((_,pos)=>pos);
  shuffle(pool);
  updateRemaining();
}

function updateRemaining(){
  remainingEl.textContent = noRepeatsEl.checked ? String(pool.length) : "∞";
}

function renderBoard(){
  boardEl.innerHTML = "";
  boardOrder.forEach((challengeIndex, pos)=>{
    const text = challenges[challengeIndex];
    const cell = document.createElement("div");
    cell.className = "cell" + (pos === activeIndex ? " active" : "");
    cell.textContent = text;
    cell.addEventListener("click", ()=> pickByBoardPos(pos, "KLICK"));
    boardEl.appendChild(cell);
  });
}

function pickRandomBoardPos(){
  if (!noRepeatsEl.checked){
    return Math.floor(Math.random()*boardOrder.length);
  }
  if (pool.length === 0) resetPool();
  return pool.pop();
}

function pickByBoardPos(pos, source){
  activeIndex = pos;
  const text = challenges[ boardOrder[pos] ];
  lastPickedText = text;

  drawCount++;
  drawCountEl.textContent = String(drawCount);
  lastTextEl.textContent = text;

  renderBoard();
  updateRemaining();
  log(`${source} → "${text}"`);

  const isJar = text.toLowerCase().includes("tbr jar");
  const sub = isJar
    ? "Du landade på TBR Jar! Klicka TBR Jar-knappen för att dra en bok 🫙"
    : "Det här är din riktning. Välj en bok som matchar rutan 💗";

  showModal(text, sub);
}

function jarPick(){
  if (!tbrJarBooks.length) return alert("Din TBR jar-lista är tom 🙂");
  const book = tbrJarBooks[Math.floor(Math.random()*tbrJarBooks.length)];
  popConfetti();
  showJarPostit(book);
  log(`TBR JAR → ${book}`);
}

async function copyLatest(){
  if (!lastPickedText) return alert("Tryck PLAY först 🙂");
  try{
    await navigator.clipboard.writeText(lastPickedText);
    log(`Kopierade: "${lastPickedText}"`);
    alert("Kopierat! ✅");
  }catch{
    alert("Kunde inte kopiera automatiskt. Markera och kopiera manuellt 🙂");
  }
}

/* Buttons */
document.getElementById("playBtn").addEventListener("click", ()=>{
  popConfetti();
  const pos = pickRandomBoardPos();
  pickByBoardPos(pos, "PLAY");
});

document.getElementById("jarBtn").addEventListener("click", jarPick);

document.getElementById("shuffleBtn").addEventListener("click", ()=>{
  resetBoardOrder();
  log("Blandade rutorna.");
});

document.getElementById("copyBtn").addEventListener("click", copyLatest);

document.getElementById("resetBtn").addEventListener("click", ()=>{
  drawCount = 0;
  drawCountEl.textContent = "0";
  lastPickedText = "";
  lastTextEl.textContent = "-";
  activeIndex = null;
  logEl.textContent = "";
  resetBoardOrder();
  log("Reset.");
});

noRepeatsEl.addEventListener("change", ()=>{
  resetPool();
  log(`No repeats: ${noRepeatsEl.checked ? "PÅ" : "AV"}`);
});

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalPlayAgain").addEventListener("click", ()=>{
  closeModal();
  document.getElementById("playBtn").click();
});
document.getElementById("modalJar").addEventListener("click", ()=>{
  closeModal();
  jarPick();
});
document.getElementById("modalCopy").addEventListener("click", copyLatest);

modalWrap.addEventListener("click", (e)=>{
  if (e.target === modalWrap) closeModal();
});

/* Init */
resetBoardOrder();
updateRemaining();
log("Spelet startat.");