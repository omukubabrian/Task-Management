let task = []
let idcounter = 0

//add a task to the list
function addtask() {
    let input = document.getElementById("taskinput");
   let taskname = input.value;
    
   if(taskname ===""){
    alert("Please enter a task name.");
    return;
   }
   task.push({
        id: idcounter++,
        name: input.value,
        completed: false
    });
displaytask()
}

//mark task as complete
function completetask(id) {
    for(let i=0; i<task.length; i++){
        if(task[i].id === id){
            task[i].completed = true
            console.log(`Task completed: ${task[i].name}`);
        }
        else{
            console.log(`Task with id ${id} not found.`);
        }
    }
    displaytask()
}
//delete a task from the list
function deletetask(id) {
    for(let i=0; i<task.length; i++){
        if(task[i].id === id){
            task.splice(i, 1)
            console.log(`Task deleted: ${task[i].name}`);
        }
        else{
            console.log(`Task with id ${id} not found.`);
        }
    }
    displaytask()
}
//display all tasks
function displaytask(){
    task.forEach((task)=>{
        console.log(`ID: ${task.id}, Name: ${task.name}, Completed: ${task.completed ? 'Yes' : 'No'}`);
    })
}
displaytask()

function displaytask() {
    let divList = document.getElementById("taskList");
    divList.innerHTML = "";

    for (let i = 0; i < task.length; i++) {
        let divtask = document.createElement("div");

        divtask.innerHTML = `
            <h3>${task[i].name}</h3>
            <p>Status: ${task[i].completed ? "Completed" : "Pending"}</p>
            <button onclick="completetask(${task[i].id})">Complete</button>
            <button onclick="deletetask(${task[i].id})">Delete</button>
        `;

        divList.appendChild(divtask);
    }
}
// Display completed tasks
function displayCompletedTasks() {
    console.log("Completed Tasks:");
    task
        .filter(task => task.completed)
        .forEach(task => console.log(`${task.id}. ${task.name}`));
}

// Display pending tasks
function displayPendingTasks() {
    console.log("Pending Tasks:");
    task
        .filter(task => !task.completed)
        .forEach(task => console.log(`${task.id}. ${task.name}`));
}