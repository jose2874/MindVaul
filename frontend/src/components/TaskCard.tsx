// frontend/src/components/TaskCard.tsx
import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="task-card">
      <span>{task.title}</span>
      <span>{task.done ? 'Feta' : 'Pendent'}</span>
    </div>
  );
}