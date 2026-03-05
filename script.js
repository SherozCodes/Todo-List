let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let statuS = [document.querySelector(".stats")];
let ul = document.querySelector(".todo-list");
let totalCount = document.querySelector("#totalCount");
let doneCount = document.querySelector("#doneCount");
let leftCount = document.querySelector("#leftCount");
let clearBtn = document.querySelector("#clearBtn");


addBtn.addEventListener("click", () => {
    if (!taskInput.value) return alert("Please enter a task.");


    let li = document.createElement("li");
    let span = document.createElement("span");
    let deletE = document.createElement("button");
    let done = document.createElement("span");


    li.classList.add("todo-tasks");
    done.classList.add("done");
    done.textContent = "✓";


    span.textContent = taskInput.value;
    deletE.textContent = "X";

    li.append(span, deletE, done);
    ul.append(li);

    taskInput.value = "";

    taskInput.focus();

    totalCount.textContent = ul.children.length;


    deletE.addEventListener("click", () => {
        li.remove();
        totalCount.textContent = ul.children.length;
        leftCount.textContent = ul.children.length;
        doneCount.textContent = document.querySelectorAll(".todo-tasks.done").length;

    })

    done.addEventListener("click", () => {
        li.classList.toggle("done");
        let doneTasks = document.querySelectorAll(".todo-tasks.done").length;
        doneCount.textContent = doneTasks;
        leftCount.textContent = ul.children.length - doneTasks;
    })

    clearBtn.addEventListener("click", () => {
        ul.textContent = "";
        totalCount.textContent = 0;
        doneCount.textContent = 0;
        leftCount.textContent = 0;
    })



})

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
})
taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {

    }
});

