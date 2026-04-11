// document.addEventListener("DOMContentLoaded", () => {
  // your code here
  const form = document.querySelector("#create-task-form")
  const taskList = document.querySelector("#tasks")
  const formInput = document.querySelector("#new-task-description")
  form.addEventListener("submit",(event)=>{
    event.preventDefault()
    const taskData = formInput.value
      

buildToDo(taskData)
form.reset()
    
  })
  function buildToDo(taskData){
    const li = document.createElement("li")
    li.textContent = taskData
  
    taskList.appendChild(li)

  }
//  });
