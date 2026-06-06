import { posts } from "./data.js";

/* =========================
   DATE PICKERS
========================= */
flatpickr("#fromDate", {
  dateFormat: "d.m.Y",
});

flatpickr("#toDate", {
  dateFormat: "d.m.Y",
});

const fromInput = document.querySelector("#fromDate");
const toInput = document.querySelector("#toDate");

const fromField = fromInput.closest(".date-field");
const toField = toInput.closest(".date-field");

const profileBadge = document.querySelector(".profile__badge");

function formatDDMMYYYY(date) {
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const y = date.getFullYear();
  return `${d}-${m}-${y}`;
}

function getMinStatsDate() {
  const dates = posts.map((p) => {
    const [d, m, y] = p.statsDate.split("-");
    return new Date(Number(y), Number(m) - 1, Number(d));
  });

  const minTime = Math.min(...dates.map((dt) => dt.getTime()));
  return new Date(minTime);
}

function updateBadge() {
  if (!profileBadge) return;

  const fromDate = fromPicker?.selectedDates?.[0];
  const toDate = toPicker?.selectedDates?.[0];

  if (fromDate) {
    profileBadge.textContent = `Start on ${formatDDMMYYYY(fromDate)}`;
    profileBadge.style.display = "inline-block";
  } else if (toDate) {
    const min = getMinStatsDate();
    profileBadge.textContent = `Start on ${formatDDMMYYYY(min)}`;
    profileBadge.style.display = "inline-block";
  } else {
    profileBadge.style.display = "none";
  }
}

const fromPicker = flatpickr(fromInput, {
  dateFormat: "Y-m-d",
  allowInput: true,
  onChange: () => {
    fromField.classList.add("active");
    visible = 8;
    render();
    updateBadge();
  },
});

const toPicker = flatpickr(toInput, {
  dateFormat: "Y-m-d",
  allowInput: true,
  onChange: () => {
    toField.classList.add("active");
    visible = 8;
    render();
    updateBadge();
  },
});

/* =========================
   CLEAR / OPEN
========================= */
fromField.querySelector(".date-field__icon--calendar")
  .addEventListener("click", () => fromPicker.open());

toField.querySelector(".date-field__icon--calendar")
  .addEventListener("click", () => toPicker.open());

fromField.querySelector(".date-field__icon--clear")
  .addEventListener("click", () => {
    fromPicker.clear();
    fromInput.value = "";
    fromField.classList.remove("active");
    visible = 8;
    render();
    updateBadge();
  });

toField.querySelector(".date-field__icon--clear")
  .addEventListener("click", () => {
    toPicker.clear();
    toInput.value = "";
    toField.classList.remove("active");
    visible = 8;
    render();
    updateBadge();
  });

/* =========================
   VIEW TOGGLE (FIXED)
========================= */
const tilesBtn = document.querySelector(".view-toggle__btn--tiles");
const rowsBtn = document.querySelector(".view-toggle__btn--rows");

const container = document.querySelector("#posts");
const btn = document.querySelector("#loadMoreBtn");

let visible = 8;
const step = 16;

let viewMode = "tiles"; // 🔥 ЄДИНЕ ДЖЕРЕЛО ПРАВДИ

tilesBtn.addEventListener("click", () => {
  viewMode = "tiles";

  tilesBtn.classList.add("active");
  rowsBtn.classList.remove("active");

  container.classList.remove("posts--rows");

  render();
});

rowsBtn.addEventListener("click", () => {
  viewMode = "rows";

  rowsBtn.classList.add("active");
  tilesBtn.classList.remove("active");

  container.classList.add("posts--rows");

  render();
});

/* =========================
   RENDER
========================= */
function render() {
  const fromDate = fromPicker?.selectedDates?.[0];
  const toDate = toPicker?.selectedDates?.[0];

  const filteredPosts = posts.filter((post) => {
    if (!fromDate && !toDate) return true;

    const [d, m, y] = post.statsDate.split("-");
    const postDate = new Date(y, m - 1, d);

    if (fromDate && postDate < fromDate) return false;
    if (toDate && postDate > toDate) return false;

    return true;
  });

  container.innerHTML = filteredPosts
    .slice(0, visible)
    .map((post) =>
      viewMode === "rows" ? renderRow(post) : renderTile(post)
    )
    .join("");

  btn.style.display =
    visible >= filteredPosts.length ? "none" : "block";
}

/* =========================
   TILE MODE
========================= */
function renderTile(post) {
  return `
    <article class="post-card">

      <img class="post-card__image" src="${post.image}" />

      <div class="post-card__body">

        <div class="post-card__stats">

          <div class="post-card__column">
            <div class="post-card__heading">Today</div>

            <div class="post-card__row">
              <img class="post-card__icon" src="./assets/icons/like_heart.svg">
              <span class="post-card__value">${post.todayLikes}</span>
            </div>

            <div class="post-card__row">
              <img class="post-card__icon" src="./assets/icons/comment.svg">
              <span class="post-card__value">${post.todayComments}</span>
            </div>
          </div>

          <div class="post-card__column">
            <div class="post-card__heading">${post.statsDate}</div>

            <div class="post-card__row">
              <img class="post-card__icon" src="./assets/icons/like_heart.svg">
              <span class="post-card__value">${post.postLikes}</span>
            </div>

            <div class="post-card__row">
              <img class="post-card__icon" src="./assets/icons/comment.svg">
              <span class="post-card__value">${post.postComments}</span>
            </div>
          </div>

        </div>

        <div class="post-card__footer">
          <span>Image upload</span>
          <span>${post.uploadDate}</span>
        </div>

      </div>

    </article>
  `;
}

/* =========================
   ROW MODE (FIXED 3 COLS)
========================= */
function renderRow(post) {
  return `
    <article class="post-card">

      <img class="post-card__image" src="${post.image}" />

      <div class="post-card__body">

        <div class="post-card__stats">

         <!-- LEFT -->
<div class="post-card__column">
  <div class="post-card__heading">Today</div>

  <div class="post-card__metrics">
    <div class="post-card__metric-row">
      <img class="post-card__icon" src="./assets/icons/like_heart.svg">
      <span class="post-card__value">${post.todayLikes}</span>
    </div>

    <div class="post-card__metric-row">
      <img class="post-card__icon" src="./assets/icons/comment.svg">
      <span class="post-card__value">${post.todayComments}</span>
    </div>
  </div>
</div>

<!-- CENTER -->
<div class="post-card__column">
  <div class="post-card__heading">${post.statsDate}</div>

  <div class="post-card__metrics">
    <div class="post-card__metric-row">
      <img class="post-card__icon" src="./assets/icons/like_heart.svg">
      <span class="post-card__value">${post.postLikes}</span>
    </div>

    <div class="post-card__metric-row">
      <img class="post-card__icon" src="./assets/icons/comment.svg">
      <span class="post-card__value">${post.postComments}</span>
    </div>
  </div>
</div>

<!-- RIGHT -->
<div class="post-card__column">
  <div class="post-card__heading">Image upload</div>
  <div class="post-card__upload-date">${post.uploadDate}</div>
</div>

        </div>

      </div>

    </article>
  `;
}

/* =========================
   LOAD MORE
========================= */
btn.addEventListener("click", () => {
  visible += step;
  render();
});

/* INIT */
render();
updateBadge();