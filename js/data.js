function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatDate(day, month, year) {
  return `${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}-${year}`;
}

function randomUploadDate() {
  const day = randomInt(1, 28);
  const month = randomInt(1, 12);

  return formatDate(day, month, 2016);
}

function randomStatsDate() {
  const day = randomInt(1, 28);
  const month = randomInt(1, 12);
  const year = randomInt(2016, 2026);

  return formatDate(day, month, year);
}

function randomImage() {
  const img = randomInt(1, 16);

  return `./assets/images/image_${img}.png`;
}

export const posts = Array.from({ length: 150 }, (_, i) => ({
  id: i + 1,

  image: randomImage(),

  uploadDate: randomUploadDate(),

  statsDate: randomStatsDate(),

  todayLikes: randomInt(53, 143),
  todayComments: randomInt(7, 28),

  postLikes: randomInt(21, 83),
  postComments: randomInt(3, 14),
}));