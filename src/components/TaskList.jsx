import React from "react";
import TaskCard from "./TaskCard";

function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
