let ul = document.getElementById("ul");
let input = document.getElementById("input");
let addBtn = document.getElementById("addBtn");






addBtn.addEventListener("click", function() {
    
    if(input.value.trim() !== "") {
        addTask();
        input.value = "";
    }
    else {
        alert("Please enter a task");
    }
    
});

let currentlyEditing = null;

let addTask = () => {

    let li = document.createElement("li");
    let span =document.createElement("span")
    span.textContent = input.value;


   let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";


    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";


    span.addEventListener("dblclick", function() {
        currentlyEditing = span;
        input.value = span.textContent
        console.log(currentlyEditing,"current")


    });


    deleteBtn.addEventListener("click", function() {
        ul.removeChild(li);
        console.log("delete clicked");
    });
    
    editBtn.addEventListener("click", function() {
        span.textContent = input.value;
        
        input.value = "";
        console.log("edit clicked");
        });
    


    span.addEventListener("click", function() {
        if(span.classList.contains("completed")) {
            span.classList.remove("completed");
        }
        else {
        span.classList.add("completed");
        console.log("li clicked");
        }
});
    li.appendChild(span)
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    ul.appendChild(li);
}

