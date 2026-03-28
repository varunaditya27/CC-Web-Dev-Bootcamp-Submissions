function addTask() {
    
   
    const input = document.getElementById("taskInput");
    const task = input.value;
    if(task === "") {
        alert("Please enter a task.");
        return;
    }
    const li= document.createElement("li");
      
    const span = document.createElement("span");
    span.textContent = task;
    li.appendChild(span);
  
    
     
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = function() {
        li.remove();
    };
    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}