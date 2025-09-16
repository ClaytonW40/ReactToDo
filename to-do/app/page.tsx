"use client";
import { useState } from "react";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

type Task = {
  id: number;
  text: string;
  priority: number;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string, priority: number) => {
    setTasks([...tasks, { id: Date.now(), text, priority, completed: false }]);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <main className="max-w-lg mx-auto mt-10 p-4 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">My To-Do List</h1>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
    </main>
  );
}

