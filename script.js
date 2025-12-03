document.querySelectorAll(".task").forEach(task => {
    task.addEventListener("dragstart", (e) => {
        e.dataTransfer.setDragImage(new Image(), 0, 0);
    });
});