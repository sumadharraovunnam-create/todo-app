document.getElementById("addBtn").addEventListener("click", function () {
  const task = document.getElementById("taskInput").value.trim()

  if (task === "") {
    return
  }

  const item = document.createElement("li")
  item.textContent = task
  document.getElementById("taskList").appendChild(item)
  document.getElementById("taskInput").value=""
})