let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks))
}

function renderTasks(filter="all"){

let list = document.getElementById("taskList")
list.innerHTML=""

let filtered = tasks.filter(task=>{
if(filter==="completed") return task.completed
if(filter==="pending") return !task.completed
return true
})

filtered.forEach((task,index)=>{

let li=document.createElement("li")

if(task.completed){
li.classList.add("completed")
}

li.innerHTML=`
<span onclick="toggleTask(${index})">${task.text}</span>
<div>
<button onclick="editTask(${index})">Edit</button>
<button onclick="deleteTask(${index})">X</button>
</div>
`

list.appendChild(li)

})

document.getElementById("taskCount").textContent =
"Total Tasks: " + tasks.length

saveTasks()
}

function addTask(){

let input=document.getElementById("taskInput")
let text=input.value.trim()

if(text===""){
alert("Enter task")
return
}

tasks.push({text:text,completed:false})

input.value=""
renderTasks()
}

function deleteTask(index){
tasks.splice(index,1)
renderTasks()
}

function toggleTask(index){
tasks[index].completed=!tasks[index].completed
renderTasks()
}

function editTask(index){

let newTask=prompt("Edit task",tasks[index].text)

if(newTask){
tasks[index].text=newTask
renderTasks()
}

}

function filterTasks(type){
renderTasks(type)
}

renderTasks()