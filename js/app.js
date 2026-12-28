// 화면 그리기 · 버튼 처리 — fetch도 서버 주소도 모르고, api.js의 함수만 부른다.

import { createTodo, deleteTodo, listTodos, setCompleted, updateDueDate, updateTitle } from "./api.js";

const list = document.getElementById("list");
const errorBox = document.getElementById("error");

// 오늘 날짜 "YYYY-MM-DD" — toISOString()은 UTC라 한국에서는 오전 9시까지 어제가 된다
function today() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function render(todos) {
  list.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("done");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = todo.completed;
    box.onchange = () => run(() => setCompleted(todo.id, box.checked));

    const title = document.createElement("span");
    title.textContent = todo.title;

    const late = todo.due_date && todo.due_date < today() && !todo.completed;
    const due = document.createElement("button");
    due.className = late ? "ghost late" : "ghost";
    due.textContent = todo.due_date ? `마감 ${todo.due_date}${late ? " · 지남" : ""}` : "마감 없음";
    due.onclick = () => {
      const next = prompt("마감일 (YYYY-MM-DD)", todo.due_date || today());
      if (next) run(() => updateDueDate(todo.id, next));
    };

    const edit = document.createElement("button");
    edit.className = "ghost";
    edit.textContent = "수정";
    edit.onclick = () => {
      const next = prompt("새 제목", todo.title);
      if (next !== null) run(() => updateTitle(todo.id, next));
    };

    const del = document.createElement("button");
    del.className = "ghost";
    del.textContent = "삭제";
    del.onclick = () => run(() => deleteTodo(todo.id));

    li.append(box, title, due, edit, del);
    list.append(li);
  }
}

async function load() {
  render(await listTodos());
}

// 요청을 보내고, 성공하면 목록을 다시 불러오고, 실패하면 오류를 보여 준다
async function run(action) {
  errorBox.textContent = "";
  try {
    await action();
    await load();
  } catch (e) {
    errorBox.textContent = e.message;
  }
}

document.getElementById("new-form").onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById("new-title");
  const dueInput = document.getElementById("new-due");
  run(async () => {
    await createTodo(input.value, dueInput.value);
    input.value = "";
    dueInput.value = "";
  });
};

run(() => Promise.resolve());
