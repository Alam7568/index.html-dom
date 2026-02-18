// const addBtn = document.getElementById("add-task-button");
// const taskInput = document.getElementById("task-Input");
// const taskParent = document.getElementById("task-parent");


// addBtn.addEventListener('click', handleAddTask)
// taskParent.addEventListener('click', handleAction)



// let taskList =JSON.parse(localStorage.getItem('task')) || []
// showTask()

// function handleAddTask() {
//     const inputText = taskInput.value.trim();

//     if (!inputText) return; 

//     taskList.push({ 
//         id: crypto.randomUUID(),
//         text: inputText,
//         completed: false
//     });

//     localStorage.setItem('task', JSON.stringify(taskList));
//     taskInput.value = "";
//     showTask();
// }




// function showTask() {
//     taskParent.innerHTML = '';

//     taskList.forEach(item => {
//         const div = document.createElement("div");

//         div.innerHTML = `
//             <div data-id="${item.id}" class="p-3 bg-white">
//                 ${item.text}

//                 <div class="flex justify-between items-center">
//                     <p class="bg-sky-500 px-3 py-1 w-fit mt-2 rounded-full text-white">
//                         ${item.completed ? "Completed" : "Pending"}
//                     </p>

//                     <div>
//                         <i data-action="edit" class="fa-solid fa-pen-to-square"></i>
//                         <i data-action="delete" class="fa-solid text-error fa-trash"></i>
//                         <i data-action="complete" class="fa-solid text-success fa-check"></i>
//                     </div>
//                 </div>
//             </div>
//         `;

//         taskParent.appendChild(div);
//     });
// }



//        function handleAction(e){
//         const element = e.target.closest("[data-id]")
//         const id = element.getAttribute("data-id")

//         if (!id) return

//         const action = e.target.closest("[data-action]")
//         const actionButton = action.getAttribute("data-action")
//         console.log(actionButton)
        
//         if (actionButton === "edit") {

//             const selectedTask = taskList.find(item => item.id == id)
//             const nonSelectedTask = taskList.filter(item => item.id !== id)

//             const selectedTaskValue = selectedTask.text
        
//             console.log(selectedTaskValue)

//             const userInput = prompt("Enter your task name", selectedTaskValue)
//             selectedTask.text = userInput

//             taskList = [...nonSelectedTask, selectedTask]
//             localStorage.setItem("task", JSON.stringify(taskList));
//             showTask()


//             console.log(userInput)
//             console.log(selectedTask)
//         }

//         else if (actionButton === "delete") {
//                 taskList = taskList.filter(item => item.id !== id)
//                 localStorage.setItem('task', JSON.stringify(taskList));
//                 showTask();
//             }

//         else if (actionButton === "complete") {

//             const selectedTask = taskList.find(item => item.id == id)
//             const nonSelectedTasks = taskList.filter(item => item.id !== id)
//             selectedTask.completed = true


//             taskList = [selectedTask , ...nonSelectedTask]
//             localStorage.setItem('task', JSON.stringify(taskList));
//             showTasks();


//             console.log(selectedTask)
//         }
//         }



const addBtn = document.getElementById("add-task-button");
const taskInput = document.getElementById("task-Input");
const taskParent = document.getElementById("task-parent");

addBtn.addEventListener("click", handleAddTask);
taskParent.addEventListener("click", handleAction);

let taskList = JSON.parse(localStorage.getItem("task")) || [];
showTask();

function handleAddTask() {
    const inputText = taskInput.value.trim();
    if (!inputText) return;

    taskList.push({
        id: crypto.randomUUID(),
        text: inputText,
        completed: false
    });

    saveAndRender();
    taskInput.value = "";
}

function showTask() {
    taskParent.innerHTML = "";

    taskList.forEach(item => {
        const div = document.createElement("div");

        div.innerHTML = `
            <div data-id="${item.id}" class="p-4 bg-white rounded-xl shadow">
                <p class="${item.completed ? "line-through text-gray-400" : ""}">
                    ${item.text}
                </p>

                <div class="flex justify-between items-center mt-3">
                    <p class="px-3 py-1 rounded-full text-white text-sm
                        ${item.completed ? "bg-green-500" : "bg-sky-500"}">
                        ${item.completed ? "Completed" : "Pending"}
                    </p>

                    <div class="flex gap-3 text-lg cursor-pointer">
                        <i data-action="edit" class="fa-solid fa-pen-to-square text-blue-500"></i>
                        <i data-action="delete" class="fa-solid fa-trash text-red-500"></i>
                        <i data-action="toggle" class="fa-solid fa-check text-green-500"></i>
                    </div>
                </div>
            </div>
        `;

        taskParent.appendChild(div);
    });
}

function handleAction(e) {
    const element = e.target.closest("[data-id]");
    if (!element) return;

    const id = element.getAttribute("data-id");

    const actionElement = e.target.closest("[data-action]");
    if (!actionElement) return;

    const action = actionElement.getAttribute("data-action");

    if (action === "delete") {
        taskList = taskList.filter(item => item.id !== id);
    }

    else if (action === "edit") {
        const task = taskList.find(item => item.id === id);
        const userInput = prompt("Edit your task", task.text);
        if (!userInput) return;
        task.text = userInput;
    }

    else if (action === "toggle") {
        const task = taskList.find(item => item.id === id);
        task.completed = !task.completed;
    }

    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("task", JSON.stringify(taskList));
    showTask();
}
