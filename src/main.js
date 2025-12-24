import "./styles/main.css";

import heroImgUrl from "./assets/images/hero.jpg";
import card1Url from "./assets/images/card-1.jpg";
import card2Url from "./assets/images/card-2.jpg";

import shuffle from "lodash/shuffle";

import { sum } from "./test.ts";

const heroImg = document.getElementById("heroImg");
const cardImg1 = document.getElementById("cardImg1");
const cardImg2 = document.getElementById("cardImg2");

const cardsWrap = document.getElementById("cards");
const cardsCount = document.getElementById("cardsCount");

const shuffleBtn = document.getElementById("shuffleBtn");
const themeBtn = document.getElementById("themeBtn");
const themeValue = document.getElementById("themeValue");

if (heroImg) heroImg.src = heroImgUrl;
if (cardImg1) cardImg1.src = card1Url;
if (cardImg2) cardImg2.src = card2Url;

const initialCards = [
  { title: "Підключення стилів", text: "CSS підключений як зовнішній файл." },
  { title: "Робота з зображеннями", text: "Зображення збираються Webpack." },
  { title: "Локальні шрифти", text: "Підключено локальний шрифт." },
  { title: "JavaScript логіка", text: "Реалізовано інтерактивність." },
  { title: "TypeScript", text: "TypeScript компілюється через Babel." },
];

let currentCards = [...initialCards];

function updateThemeLabel() {
  if (!themeValue) return;

  themeValue.textContent = document.body.classList.contains("theme-light")
    ? "light"
    : "dark";
}

function renderCards(list) {
  if (!cardsWrap) return;

  cardsWrap.innerHTML = list
    .map(
      (c, i) => `
        <div class="card">
          <h3 class="card__title">${i + 1}. ${c.title}</h3>
          <p class="card__text">${c.text}</p>
        </div>
      `
    )
    .join("");

  if (cardsCount) cardsCount.textContent = String(list.length);
}

renderCards(currentCards);
updateThemeLabel();

if (shuffleBtn) {
  shuffleBtn.addEventListener("click", () => {
    currentCards = shuffle([...currentCards]);
    renderCards(currentCards);
  });
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("theme-light");
    updateThemeLabel();
  });
}

console.log("TypeScript sum(2, 3) =", sum(2, 3));
