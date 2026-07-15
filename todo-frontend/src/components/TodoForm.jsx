function TodoForm({
  taskInput,
  onInputChange,
  onSubmit,
  submitting,
}) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Enter a new task"
        value={taskInput}
        onChange={onInputChange}
        disabled={submitting}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default TodoForm;