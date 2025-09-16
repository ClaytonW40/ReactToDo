import TaskItem from "./TaskItem";

interface Task {
  id: number;
  text: string;
  priority: number;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

export default function TaskList({ tasks, onToggle, onRemove }: TaskListProps) {
  return (
    <div className="flex flex-col gap-2">
      {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
      {tasks
        .sort((a, b) => b.priority - a.priority)
        .map((task) => (
          <TaskItem
            key={task.id}
            {...task}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
    </div>
  );
}
