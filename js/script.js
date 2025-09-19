function addTodo() {
    const todo = document.getElementById("todo");
    const date = document.getElementById("date");

    const inputTodo = todo.value.trim();
    const inputDate = date.value;

    if (validateInput(inputTodo, inputDate)) {
        const table = document.getElementById("todo-tbody");
        const row = table.insertRow();

        //Task
        const cell1 = row.insertCell(0);
        cell1.textContent = inputTodo;
        cell1.className = "border px-4 py-2";

        //Date
        const cell2 = row.insertCell(1);
        cell2.textContent = inputDate;
        cell2.className = "border px-4 py-2";

        //Status
        const cell3 = row.insertCell(2);
        cell3.textContent = "Pending";
        cell3.className = "border px-4 py-2";

        //Action
        const cell4 = row.insertCell(3);
        cell4.innerHTML = `<button class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>`;
        cell4.className = "border px-4 py-2";
        const delBtn = cell4.querySelector("button");
        delBtn.onclick = function () {
            row.remove();
        }

        todo.value = "";
        date.value = "";
    }
}

function validateInput(todo, date) {
    if (todo === "" || date === "") {
        alert("Semua Input harus diisi!")
        return false
    }
    return true;
}

function deleteAll() {
    const table =  document.getElementById("todo-tbody");
    table.innerHTML = "";
}

function filterTodo() {
    const input = document.getElementById("filterInput").value.toLowerCase();
    const tbody = document.getElementById("todo-tbody");
    const rows = tbody.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
        const taskCell = rows[i].getElementsByTagName("td")[0]; // kolom Task
        if (taskCell) {
            const textValue = taskCell.textContent || taskCell.innerText;
            if (textValue.toLowerCase().includes(input)) {
                rows[i].style.display = "";  // tampilkan
            } else {
                rows[i].style.display = "none"; // sembunyikan
            }
        }
    }
}