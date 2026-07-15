import TodoItem from "./TodoItem";

function TodoList({
  tasks,
  loading,
  onToggle,
  onDelete,
}) {
  if (loading) {
    return (
      <p className="loading-message">
        Loading tasks...
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="empty-message">
        No tasks added yet.
      </p>
    );
  }

  return (
    <section className="todo-list">
      {tasks.map(function (task) {
        return (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        );
      })}
    </section>
  );
}

export default TodoList;