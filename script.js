console.log("Task Manager Loaded Successfully");

const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Load tasks when page opens
loadTasks();

function loadTasks(){

    fetch("/tasks")

    .then(response => response.json())

    .then(tasks => {

        taskList.innerHTML = "";

        if(tasks.length===0){

            taskList.innerHTML = `
            <div class="card">
                <h3>No Tasks Available</h3>
                <p>Add your first task.</p>
            </div>
            `;

            return;

        }

        tasks.forEach(task=>{

            taskList.innerHTML += `

            <div class="card">

                <h3>${task.title}</h3>

                <p>${task.description}</p>

                <p><strong>Status:</strong> ${task.status}</p>

                <button class="edit-btn"
                onclick="updateTask('${task._id}')">

                Complete

                </button>

                <button class="delete-btn"
                onclick="deleteTask('${task._id}')">

                Delete

                </button>

            </div>

            `;

        });

    });

}

// Add Task
form.addEventListener("submit",function(e){

    e.preventDefault();

    const title=document.getElementById("title").value;

    const description=document.getElementById("description").value;

    fetch("/tasks",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            title,

            description

        })

    })

    .then(()=>{

        form.reset();

        loadTasks();

    });

});

// Delete Task
function deleteTask(id){

    fetch(`/tasks/${id}`,{

        method:"DELETE"

    })

    .then(()=>{

        loadTasks();

    });

}

// Update Task
function updateTask(id){

    fetch(`/tasks/${id}`,{

        method:"PUT"

    })

    .then(()=>{

        loadTasks();

    });

}