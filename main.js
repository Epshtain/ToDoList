// Селекторы

const fullDay = document.getElementById("full-day");
const hourText = document.getElementById("hour");
const minuteText = document.getElementById("minute");
const secondText = document.getElementById("second");

const form = document.getElementById("form-create");
const input = document.getElementById("input-create");
const elList = document.getElementById("list-group-todo");

// Получаем данные из localStorage

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Текущая дата

function getTime() {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();

  return `${day}/${month}/${year}`;
}

// Сохранение

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Ошибка

function showError(message) {
  const error = document.getElementById("message-create");

  error.textContent = message;

  setTimeout(() => {
    error.textContent = "";
  }, 2500);
}

// Отрисовка

function showToDos() {

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  const now = new Date();

  fullDay.textContent =
    `${months[now.getMonth()]}, ${now.getDate()}, ${now.getFullYear()}`;

  hourText.textContent =
    String(now.getHours()).padStart(2, "0");

  minuteText.textContent =
    String(now.getMinutes()).padStart(2, "0");

  secondText.textContent =
    String(now.getSeconds()).padStart(2, "0");

  elList.innerHTML = "";

  todos.forEach((todo, index) => {

    elList.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">

        <span>
          ${index + 1}. ${todo.text}
        </span>

        <button
          class="btn btn-danger btn-sm"
          onclick="deleteTodo(${index})"
        >
          Delete
        </button>

      </li>
    `;
  });
}

// Добавление задачи

form.addEventListener("submit", function (e) {

  e.preventDefault();

  const text = input.value.trim();

  if (!text) {
    showError("*Please enter a task");
    return;
  }

  todos.push({
    text: text,
    time: getTime()
  });

  saveTodos();
  showToDos();

  form.reset();
});

// Удаление

function deleteTodo(index) {

  todos.splice(index, 1);

  saveTodos();
  showToDos();
}

// Запуск

showToDos();

setInterval(() => {
  const now = new Date();

  fullDay.textContent =
    `${[
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ][now.getMonth()]}, ${now.getDate()}, ${now.getFullYear()}`;

  hourText.textContent =
    String(now.getHours()).padStart(2, "0");

  minuteText.textContent =
    String(now.getMinutes()).padStart(2, "0");

  secondText.textContent =
    String(now.getSeconds()).padStart(2, "0");

}, 1000);