"use client";
import { useState } from "react";
import useTasks from "@/hooks/useTasks";

export default function AddTask() {
  const [text, setText] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
        className="border p-2 flex-1"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">Add</button>
    </form>
  );
}
