// frontend/src/components/TaskToggle.tsx
import { useState } from 'react';
import TaskCard from './TaskCard';
import type { Task } from '../types';

interface TaskToggleProps {
  tasks: Task[];
}

export default function TaskToggle({ tasks }: TaskToggleProps) {
  const [showTasks, setShowTasks] = useState(false);

  return (
    <div className="task-toggle">
      <button
        type="button"
        onClick={() => setShowTasks((prev) => !prev)}
      >
        {showTasks ? 'Amaga les tasques' : 'Mostra les tasques'}
      </button>

      {showTasks && (
        <section aria-label="Llista de tasques">
          {tasks.length === 0 ? (
            <p>Encara no tens cap tasca.</p>
          ) : (
            tasks.map((task) => <TaskCard key={task.id} task={task} />)
          )}
        </section>
      )}
    </div>
  );
}