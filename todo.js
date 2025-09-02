function createTodoItem() {
    // get inpit value from the user

    let input_Val = document.querySelector(".input_box input").value;
    console.log(input_Val);

    if (input_Val === "") {
        alert("PLease Enter A task")
    }

    else {
        // Create Element To store todo
        let todoItem = document.createElement("div");
        todoItem.innerHTML = `<span> ${input_Val}</span> <span class = "edit-hide"><input type="text"/><i onclick="editTodo(event)" "  class="fa-solid fa-pen-to-square"></i> </span> <button onclick = "edit_toggle(event)">Edit</button><i onclick=" delete_todo(event)" class="fa-solid fa-trash"></i> `;


        //    adding class list to the element
        todoItem.classList.add("todo-item-style");
        //   appending element into the container
        document.querySelector(".todoItems").appendChild(todoItem)
    }




}

function editTodo(e) {
    console.log(e.target.previousSibling.value);
    let EditVal = e.target.previousElementSibling.value;

    e.target.parentElement.previousElementSibling.innerText = EditVal;
    e.target.previousElementSibling.value = "";

    e.target.parentElement.classList.toggle("edit_hide");



}

function edit_toggle(e) {
    e.target.previousElementSibling.classList.toggle("edit-hide");
}

function delete_todo(e) {
    e.target.parentElement.remove();
}