const categories = document.querySelectorAll("#category");
let elements = 0;

categories.forEach((item) => {
  const liCounter = item.querySelectorAll("li");
  const title = item.querySelector("#title");
  elements = liCounter.length;

  console.log(`Категорія: ${title.textContent}`);
  console.log(`Кількість елементів: ${elements}`);
});
