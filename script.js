let tasksData = {};


const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
let dragElement = null;
const tasks = document.querySelectorAll(".task");
const columns = [todo, progress, done];


function addTask(title, desc, column) {
    const div = document.createElement("div");

    div.classList.add("task")
    div.setAttribute("draggable", "true");

    div.innerHTML = `<h2>${title}</h2>
                    <p>${desc}</p>
                    <button class="delete-btn">Delete</button>`

    column.appendChild(div);

    div.addEventListener("drag", (e)=> {
        dragElement = div;
    })
    
    const deleteBtn = div.querySelector(".delete-btn")
    deleteBtn.addEventListener("click", () => {
        div.remove();
        updateTaskCount();
    })
    return div;
    
}

function updateTaskCount() {
     columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");
            
            tasksData[col.id] = Array.from(tasks).map(t=> { 
                return {
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText
                }
            })
            

            localStorage.setItem("tasks", JSON.stringify(tasksData));
            count.innerText = tasks.length;
        })
}




if(localStorage.getItem("tasks")) {

    const data = JSON.parse(localStorage.getItem("tasks"));

    for(const col in data) {
        const column = document.querySelector(`#${col}`);
        data[col].forEach(task => {

            addTask(task.title, task.desc, column);

        })
    }
    
    updateTaskCount();
}




tasks.forEach(task => {
    task.addEventListener("drag", (e)=> {
        dragElement = task;
    })
});


function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", (e)=> {
        e.preventDefault();

    })

    column.addEventListener("drop", (e)=> {
        e.preventDefault();

        column.appendChild(dragElement);
        column.classList.remove("hover-over");


        updateTaskCount();



    })
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".modal .bg")
const addTaskButton = document.querySelector(".modal .add-task-btn")

toggleModalButton.addEventListener("click", ()=> {
    modal.classList.toggle("active");
})

modalBg.addEventListener("click", ()=> {
    modal.classList.remove("active");
})


addTaskButton.addEventListener("click", ()=> {

    const taskTitle = document.querySelector("#task-title").value;
    const taskDesc = document.querySelector("#task-desc").value;

    addTask(taskTitle, taskDesc, todo);
    updateTaskCount();
    modal.classList.remove("active");

    document.querySelector("#task-title").value = "";
    document.querySelector("#task-desc").value = "";
})