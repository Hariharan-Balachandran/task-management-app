import TaskItem from "./TaskItem";

function TaskList({ tasks, fetchTasks }) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} fetchTasks={fetchTasks} />
      ))}
    </div>
  );
}

export default TaskList;