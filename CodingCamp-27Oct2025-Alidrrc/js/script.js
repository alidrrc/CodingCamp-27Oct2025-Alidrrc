document.addEventListener("DOMContentLoaded", function () {
    const taskInput = document.querySelector("#todo-input[type='text']");

    const addButton = document.getElementById("add-button");
    const deleteButton = document.getElementById("delete");
    const filterButton = document.getElementById("filter");
    const taskList = document.getElementById("taskList");
    const noTaskMsg = document.getElementById("noTaskMsg");
    const dateInput = document.getElementById("todo-date");

    // Fungsi untuk memperbarui tampilan pesan "Belum ada kegiatan"
    function updateNoTaskMessage() {
        noTaskMsg.style.display = taskList.children.length === 0 ? "block" : "none";
    }

    // Fungsi untuk menambah kegiatan baru
    function addTask(event) {
        event.preventDefault();

        const taskText = taskInput.value.trim();
        const taskDate = dateInput.value;

        if (taskText === "" || taskDate === "") {
            alert("Masukkan kegiatan dan tanggal terlebih dahulu!");
            return;
        }

        const li = document.createElement("li");
        li.textContent = `${taskText} - ${taskDate}`;

        // Tambahkan tombol hapus di tiap kegiatan
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Hapus";
        deleteBtn.style.backgroundColor = "red";
        deleteBtn.style.color = "white";
        deleteBtn.style.border = "none";
        deleteBtn.style.padding = "5px 10px";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.style.borderRadius = "5px";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.fontWeight = "bold";
        deleteBtn.classList.add("delete-single");
        deleteBtn.addEventListener("click", () => {
            li.remove();
            updateNoTaskMessage();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        // Kosongkan input
        taskInput.value = "";
        dateInput.value = "";
        updateNoTaskMessage();
    }

    // Fungsi hapus semua kegiatan
    function deleteAllTasks() {
        if (confirm("Yakin ingin menghapus semua kegiatan?")) {
            taskList.innerHTML = "";
            updateNoTaskMessage();
        }
    }

    // Fungsi filter kegiatan berdasarkan tanggal
    function filterTasks() {
        const filterDate = prompt("Masukkan tanggal (format: YYYY-MM-DD):");

        if (!filterDate) return;

        const items = taskList.querySelectorAll("li");
        let ada = false;

        items.forEach(item => {
            if (item.textContent.includes(filterDate)) {
                item.style.display = "list-item";
                ada = true;
            } else {
                item.style.display = "none";
            }
        });

        if (!ada) {
            alert("Tidak ada kegiatan di tanggal tersebut.");
        }
    }

    // Event listener
    addButton.addEventListener("click", addTask);
    deleteButton.addEventListener("click", deleteAllTasks);
    filterButton.addEventListener("click", filterTasks);

    updateNoTaskMessage();
});