interface TaskItemProps {
  id: number;
  text: string;
  priority: number;
  completed: boolean;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

export default function TaskItem({
  id,
  text,
  priority,
  completed,
  onToggle,
  onRemove,
}: TaskItemProps) {
  const priorityColors = {
    1: "bg-green-200",
    2: "bg-yellow-200",
    3: "bg-red-200",
  };

  return (
    <div className={`flex justify-between items-center p-3 rounded shadow ${priorityColors[priority]}`}>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />
        <span className={completed ? "line-through text-gray-500" : ""}>
          {text}
        </span>
      </div>
      <button
        onClick={() => onRemove(id)}
        className="text-red-600 hover:text-red-800"
      >
        ✕
      </button>
    </div>
  );
}
