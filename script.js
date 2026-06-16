let ul = document.getElementById("ul");
let input = document.getElementById("input");
let section = document.getElementById("section")
let p = document.querySelector("p")



    let addBtn = document.createElement("button");
    addBtn.textContent= "add"


   let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";


    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    p.appendChild(addBtn)
    p.appendChild(deleteBtn);
    p.appendChild(editBtn);
    

let currentlyEditing = null;

let addTask = () => {

    let li = document.createElement("li");
    li.textContent = input.value;





    li.addEventListener("dblclick", function() {
        currentlyEditing = li;
        input.value = li.textContent
        console.log(currentlyEditing,"current")


    });


    
    


    li.addEventListener("click", function() {
        if(li.classList.contains("completed")) {
            li.classList.remove("completed");
        }
        else {
        li.classList.add("completed");
        console.log("li clicked");
        }
});
    
    ul.appendChild(li);
}


addBtn.addEventListener("click", function() {
    
    if(input.value.trim() !== "") {
        addTask();
        input.value = "";
    }
    
    else {
        alert("Please enter a task");
    }
    
});

deleteBtn.addEventListener("click", function() {
        
        if(currentlyEditing === null){
        alert("please select a task")
    }
    else{
        ul.removeChild(currentlyEditing);
        console.log("delete clicked");
    }
    });
    
    editBtn.addEventListener("click", function() {
        
        if(currentlyEditing === null){
        alert("please select a task")
    }
    else{
        currentlyEditing.textContent = input.value;
        
        input.value = "";
        console.log("edit clicked");
        
    }
        currentlyEditing = null;
        });