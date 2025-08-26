"use client";
import useTasks from "@/hooks/useTasks";

export default function TaskItem({ task }) {
  const { toggleTask, removeTask } = useTasks();

  return (
    <li className="flex justify-between p-2 border-b">
      <span
        onClick={() => toggleTask(task.id)}
        className={`cursor-pointer ${task.completed ? "line-through text-gray-500" : ""}`}
      >
        {task.text}
      </span>
      <button
        onClick={() => removeTask(task.id)}
        className="text-red-500"
      >
        ❌
      </button>
    </li>
  );
}
