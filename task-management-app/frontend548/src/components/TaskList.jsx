
import TaskCard from "./TaskCard";

function TaskList({ tasks, onUpdate, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks available</h3>
        <p>Create your first task to get started.</p>
      </div>
    );
  }

  return (
    <section className="task-list">
      <h2>Your Tasks</h2>

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default TaskList;
