const inputTask = document.querySelector(".input-task");
const addBtn = document.querySelector(".add-btn");
const taskList = document.querySelector(".task-list");
const compStatus = document.querySelector("#completed");
const actStatus = document.querySelector("#active");
const mode = document.querySelector(".mode");
let compCount = 0;
let actCount = 0;
let taskCount = 0;

window.addEventListener("load", () => {
    compStatus.innerText = `${compCount} Completed`;
    actStatus.innerText = `${actCount} Active`;

})

const emptyStateHtml = `<div class="empty-state">
                <i class="fa-solid fa-circle-exclamation"></i>
                <h3>No tasks yet</h3>
                <p>Add a task to get started</p>
                </div>`

const updateEmptyState = () => {
    const existingEmpty = document.querySelector(".empty-state");

    if (taskCount === 0) {
        if (!existingEmpty) {
            taskList.insertAdjacentHTML("afterend", emptyStateHtml);
        }
    }
    else {
        if (existingEmpty) {
            existingEmpty.remove();
        }
    }
}

window.addEventListener("load", updateEmptyState);

const updateActive = (count) => {
    actStatus.innerText = `${count} Active`;
}

const updateCompleted = (count) => {
    compStatus.innerText = `${count} completed`;
}

const createTask = (task) => {
    const li = document.createElement("li");
    li.className = "task";
    li.id = `t${taskCount}`

    li.innerHTML = `
                    <input class="check" type="checkbox">
                    <span class="task-text">${task}</span>
                    <button class="dlt-task"><i class="fa-regular fa-trash-can"></i></button>
                    `
    return li;
}

addBtn.addEventListener("click", () => {
    let val = inputTask.value;
    let task = createTask(val);
    if (val !== ""){
        taskList.append(task);
        taskCount ++;
        updateEmptyState();
        actCount ++;
        updateActive(actCount);
    }else{
        alert("Write a task!!!");
    }
    
});

taskList.addEventListener("click", (evt) => {
    const dltBtn = evt.target.closest(".dlt-task");
    if (!dltBtn) return;

    const taskItem = dltBtn.closest(".task");
    const checkbox = taskItem.querySelector(".check");

    if (checkbox.checked) {
        compCount--;
        updateCompleted(compCount);
    } else {
        actCount--;
        updateActive(actCount);
    }
    
    taskItem.remove();
    taskCount--;
    updateEmptyState();
})

taskList.addEventListener("change", (evt) => {
    if (!evt.target.classList.contains("check")) return;

    const task = evt.target.closest(".task");
    const taskTxt = task.querySelector(".task-text");

    if (evt.target.checked) {
        taskTxt.style.textDecoration = "line-through";
        compCount ++;
        updateCompleted(compCount);
        actCount --;
        updateActive(actCount);
    } else {
        taskTxt.style.textDecoration = "none";
        compCount --;
        updateCompleted(compCount);
        actCount ++;
        updateActive(actCount);
    }

});

mode.addEventListener("click", () => {
    document.body.classList.toggle("dark");
})

