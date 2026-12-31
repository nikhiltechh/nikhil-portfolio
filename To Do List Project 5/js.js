const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addBtn.addEventListener("click", addTask);

function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){

        alert("Please enter a task");
        return;
    }

    tasks.push({

        text:text,

        completed:false
    });

    saveTasks();

    displayTasks();

    taskInput.value="";
}

function displayTasks(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        const span=document.createElement("span");

        span.innerText=task.text;

        span.classList.add("task");

        if(task.completed){

            span.classList.add("completed");
        }

        span.addEventListener("click",()=>{

            tasks[index].completed=!tasks[index].completed;

            saveTasks();

            displayTasks();

        });

        const deleteBtn=document.createElement("button");

        deleteBtn.innerText="Delete";

        deleteBtn.classList.add("delete");

        deleteBtn.addEventListener("click",()=>{

            tasks.splice(index,1);

            saveTasks();

            displayTasks();

        });

        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}