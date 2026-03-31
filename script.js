// CONTACT FORM VALIDATION

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value.trim()
let email=document.getElementById("email").value.trim()
let message=document.getElementById("message").value.trim()

let msg=document.getElementById("formMsg")

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/

if(name=="" || email=="" || message=="")
{

msg.style.color="yellow"
msg.innerText="Please fill all fields"

return

}

if(!email.match(emailPattern))
{

msg.style.color="red"
msg.innerText="Invalid email format"

return

}

msg.style.color="lightgreen"
msg.innerText="Message sent successfully"

})



// TODO LIST

function addTask(){

let taskInput=document.getElementById("taskInput")
let taskValue=taskInput.value.trim()

if(taskValue==="") return

let li=document.createElement("li")

let span=document.createElement("span")

span.innerText=taskValue

let deleteBtn=document.createElement("button")

deleteBtn.innerText="Delete"
deleteBtn.classList.add("deleteBtn")

deleteBtn.onclick=function(){

li.remove()

}

li.appendChild(span)
li.appendChild(deleteBtn)

document.getElementById("taskList").appendChild(li)

taskInput.value=""

}