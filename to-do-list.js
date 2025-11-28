const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("tasklist");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  const type = document.getElementById("tasktype").value;

  if (text === "") {
    alert("nama list dulu dong");
    return;
  }

  const todo = {
    id: Date.now(),
    text: text,
    type: type,
    completed: false,
  };

  todos.push(todo);
  input.value = "";
  save();
  renderTodos();
});

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((t) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    if (t.completed) textSpan.classList.add("completed");
    textSpan.textContent = `[${t.type}] ${t.text}`;

    textSpan.onclick = () => {
      t.completed = !t.completed;
      save();
      renderTodos();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn edit-btn";
    editBtn.onclick = () => {
      const newText = prompt("Edit tugas:", t.text);
      if (!newText) return;
      t.text = newText;
      save();
      renderTodos();
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.className = "btn delete-btn";
    delBtn.onclick = () => {
      todos = todos.filter((todo) => todo.id !== t.id);
      save();
      renderTodos();
    };

    li.appendChild(textSpan);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

renderTodos();
