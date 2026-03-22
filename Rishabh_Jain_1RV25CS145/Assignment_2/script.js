function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Enter a task");
    return;
  }

  const list = document.getElementById("taskList");

  list.innerHTML += `
    <li>
      <div style="display:flex;align-items:center;gap:8px;">
        <input type="checkbox" onchange="toggleTask(this)">
        <span>${taskText}</span>
      </div>
      <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    </li>
  `;

  input.value = "";
}

function deleteTask(btn) {
  btn.parentElement.remove();
}

function toggleTask(checkbox) {
  const span = checkbox.nextElementSibling;
  span.classList.toggle("completed", checkbox.checked);
}