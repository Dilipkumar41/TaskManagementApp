"use client";
import useTasks from "@/hooks/useTasks";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  return (
    <div className="p-2">
      <h3 className="font-bold mb-2">Tasks ({completed}/{total} completed)</h3>
      <ul>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
