function TodoItem({
  task,
  onToggle,
  onDelete,
}) {
  let taskClassName = "";
  let buttonText = "Complete";

  if (task.completed) {
    taskClassName = "completed";
    buttonText = "Undo";
  }

  return (
    <article className="todo-item">
      <span className={taskClassName}>
        {task.title}
      </span>

      <div className="todo-actions">
        <button
          type="button"
          onClick={function () {
            onToggle(task);
          }}
        >
          {buttonText}
        </button>

        <button
          type="button"
          onClick={function () {
            onDelete(task.id);
          }}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TodoItem;