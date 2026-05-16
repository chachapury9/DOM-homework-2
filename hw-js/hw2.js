const ul = document.getElementById("ingredients");
const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];

ingredients.forEach((item) => {
  let newLi = document.createElement("li");
  let liText = document.createElement("p");

  ul.append(newLi);
  newLi.append((liText.textContent = item));
});
