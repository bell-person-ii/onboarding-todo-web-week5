// API 호출 — 서버에 닿는 코드는 이 파일에만 둔다.
// 서버의 Repository가 "DB에 닿는 유일한 곳"이듯, 주소나 요청 모양이 바뀌면 여기만 고친다.

import { API_BASE } from "./config.js";

// 응답을 확인하고 결과를 꺼낸다 — 성공이 아니면 오류로 던진다
async function check(res, label) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${label} → ${res.status} ${text}`);
  }
  return res.status === 204 ? null : res.json(); // 204는 본문이 없다
}

// 목록 조회 — GET /todos
export async function listTodos() {
  const res = await fetch(`${API_BASE}/todos`);
  return check(res, "GET /todos");
}

// 등록 — POST /todos, 본문 {"title": title}, 마감일이 있으면 {"title", "due_date": "YYYY-MM-DD"}
export async function createTodo(title, dueDate) {
  const body = dueDate ? { title, due_date: dueDate } : { title };
  const res = await fetch(`${API_BASE}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return check(res, "POST /todos");
}

// 제목 수정 — PATCH /todos/{id}, 본문 {"title": title}
export async function updateTitle(id, title) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return check(res, `PATCH /todos/${id}`);
}

// 완료 변경 — PATCH /todos/{id}, 본문 {"completed": completed}
export async function setCompleted(id, completed) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  return check(res, `PATCH /todos/${id}`);
}

// 마감일 변경 — PATCH /todos/{id}, 본문 {"due_date": "YYYY-MM-DD"}
export async function updateDueDate(id, dueDate) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ due_date: dueDate }),
  });
  return check(res, `PATCH /todos/${id}`);
}

// 삭제 — DELETE /todos/{id}, 본문 없음
export async function deleteTodo(id) {
  const res = await fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" });
  return check(res, `DELETE /todos/${id}`);
}
