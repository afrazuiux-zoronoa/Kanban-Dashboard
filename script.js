// SELECTIONS
let section;
let todo;
let progress;
let finished;
let draggedElem;
let tasks;
let newTaskBtn;
let newTask;
let cancelBtn;
let addBtn;
let inputTitle;
let inputDescription;

function assignElements() {
    section = document.querySelector("section");
    todo = document.querySelector("#todo");
    progress = document.querySelector("#progress");
    finished = document.querySelector("#finished");
    draggedElem = null;
    tasks = document.querySelectorAll(".task");
    newTaskBtn = document.querySelector("#newTask-btn");
    newTask = document.querySelector(".newTask");
    cancelBtn = document.querySelector("#cancel-btn");
    addBtn = document.querySelector("#add-btn");
    inputTitle = document.querySelector("#title-input");
    inputDescription = document.querySelector("#des-input");
}

assignElements();
loadBoard();
assignElements();
rebindEvents();

function rebindEvents() {
    // NEW TASK BUTTON
    newTaskBtn.addEventListener("click", () => {
        newTask.classList.add("show");
    })

    cancelBtn.addEventListener("click", () => {
        newTask.classList.remove("show");
    })

    addBtn.addEventListener("click", () => {
        if (inputTitle.value.trim() !== "" && inputDescription.value.trim() !== "") {

            let createNewTask = createTask(inputTitle.value, inputDescription.value);
            todo.appendChild(createNewTask);


            inputTitle.value = "";
            inputDescription.value = "";

            newTask.classList.remove("show");
            saveBoard();
        }
    })

    updateCount(todo);
    updateCount(progress);
    updateCount(finished);

    dragOntaskCol(todo);
    dragOntaskCol(progress);
    dragOntaskCol(finished);
}


// CREATE TASK FNC
function createTask(title, desc) {
    // main task container
    const task = document.createElement("div");
    task.className = "task";
    task.draggable = true;

    // text wrapper
    const textDiv = document.createElement("div");
    textDiv.className = "text";

    const h1 = document.createElement("h1");
    h1.textContent = title;

    const pDesc = document.createElement("p");
    pDesc.textContent = desc;

    textDiv.appendChild(h1);
    textDiv.appendChild(pDesc);

    // delete button
    const deleteBtn = document.createElement("p");
    deleteBtn.className = "btn delete-btn";
    deleteBtn.innerHTML = `Delete <i class="ri-subtract-line"></i>`;

    // final structure
    task.appendChild(textDiv);
    task.appendChild(deleteBtn);

    return task;
}

// TASK COUNT FUNCTION
function updateCount(elem) {
    let finalCount = elem.querySelectorAll(".task:not(.newTask)").length;
    elem.querySelector(".count").textContent = `${finalCount} Tasks`;
}

// DRAG LOGIC FUNCTION
function dragOntaskCol(elem) {
    elem.addEventListener("dragstart", (e) => {
        if (e.target.closest(".input")) { 
            e.preventDefault(); 
            return; 
        }
        draggedElem = e.target.closest(".task");
    });

    elem.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    elem.addEventListener("dragenter", () => elem.classList.add("hover-over"));
    elem.addEventListener("dragleave", () => elem.classList.remove("hover-over"));

    elem.addEventListener("drop", (e) => {
        e.preventDefault();
        elem.append(draggedElem);
        elem.classList.remove("hover-over");
        saveBoard();

        updateCount(todo);
        updateCount(progress);
        updateCount(finished);
    });

    elem.addEventListener("click", (e) => {
        const btn = e.target.closest(".delete-btn");
        if (!btn) return;

        e.target.closest(".task").remove();

        saveBoard();

        updateCount(todo);
        updateCount(progress);
        updateCount(finished);
    })
}

// SAVING AND GETTING FROM LOCAL STORAGE
function saveBoard() {
    localStorage.setItem("Kanban-Board", section.innerHTML);
}

function loadBoard() {
    let saved = localStorage.getItem("Kanban-Board");
    if (saved) {
        section.innerHTML = saved;
    }
}