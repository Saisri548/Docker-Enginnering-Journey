
function TaskCard({ task, onUpdate, onDelete }) {
  const statuses = [
    "Pending",
    "In Progress",
    "Completed"
  ];

  const handleStatusChange = () => {
    const currentIndex = statuses.indexOf(task.status);
    const nextIndex = (currentIndex + 1) % statuses.length;

    onUpdate(task.id, {
      ...task,
      status: statuses[nextIndex]
    });
  };

  return (
    <div className="task-card">
      <div className="task-details">
        <h3>{task.title}</h3>

        <p>{task.description || "No description provided"}</p>

        <div className="task-meta">
          <span className={`priority ${task.priority?.toLowerCase()}`}>
            {task.priority}
          </span>

          <span className="status">
            {task.status}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={handleStatusChange}>
          Next Status
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
