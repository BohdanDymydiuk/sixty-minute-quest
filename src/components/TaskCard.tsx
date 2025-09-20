// TODO: Create the TaskCard component
// Requirements:
// - Display task title, description, priority, due date
// - Show completion status
// - Include edit and delete buttons
// - Use proper TypeScript types
// - Apply priority color coding
// - Make it responsive

import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Task, Priority } from "@/types/Task";
import { format } from "date-fns";

const priorityColors: Record<Priority, string> = {
  high: "bg-red-500 text-white",
  medium: "bg-yellow-500 text-black",
  low: "bg-green-500 text-white",
};

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  // Animate card entry and hover using Framer Motion
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }}
      transition={{ duration: 0.3, type: "spring" }}
      className="mb-4"
    >
      <Card className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 shadow">
        <div className="flex-1 w-full">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold" aria-label="Task title">
              {task.title}
            </h3>
            <Badge
              className={priorityColors[task.priority]}
              aria-label={`Priority: ${task.priority}`}
            >
              {task.priority.toUpperCase()}
            </Badge>
          </div>
          {task.description && (
            <p className="text-gray-600 mb-2" aria-label="Task description">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-4 text-sm mb-2">
            <span aria-label="Due date">
              Due: {format(new Date(task.dueDate), "PPP")}
            </span>
            <span
              aria-label="Completion status"
              className={task.completed ? "text-green-600" : "text-gray-400"}
            >
              {task.completed ? "Completed" : "Incomplete"}
            </span>
          </div>
        </div>
        {/* Action buttons for editing, deleting, and toggling completion status */}
        <div className="flex flex-col md:flex-row gap-2 mt-2 md:mt-0">
          {/* Edit button triggers parent handler with current task */}
          <Button
            variant="outline"
            aria-label="Edit task"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          {/* Delete button removes the task by id */}
          <Button
            variant="destructive"
            aria-label="Delete task"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </Button>
          {/* Toggle button switches between complete/incomplete */}
          <Button
            variant="secondary"
            aria-label="Toggle complete"
            onClick={() => onToggleComplete(task.id)}
          >
            {task.completed ? "Mark Incomplete" : "Mark Complete"}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
