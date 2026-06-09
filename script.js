const taskList = document.getElementById("taskList");

loadTasks();

function addTask(){

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    const task = {
        text: taskInput.value,
        date: taskDate.value,
        time: taskTime.value,
        completed: false
    };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    loadTasks();
}

function loadTasks(){

    taskList.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div>
                <strong>${task.text}</strong><br>
                ${task.date} ${task.time}
            </div>

            <div class="actions">
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="editTask(${index})">✏</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks",JSON.stringify(tasks));

    loadTasks();
}

function deleteTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks.splice(index,1);

    localStorage.setItem("tasks",JSON.stringify(tasks));

    loadTasks();
}

function editTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    let newTask = prompt("Edit Task",tasks[index].text);

    if(newTask !== null){
        tasks[index].text = newTask;

        localStorage.setItem("tasks",JSON.stringify(tasks));

        loadTasks();
    }
}