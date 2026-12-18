// frontend/src/App.tsx
import { useState } from 'react';
import Header from './components/Header';
import NoteList from './components/NoteList';
import NoteStats from './components/NoteStats';
import TaskToggle from './components/TaskToggle';
import type { Note, Task } from './types';

const initialNotes: Note[] = [
  { id: 1, title: 'Aprendre React', content: 'JSX, components i props', tag: 'frontend' },
  { id: 2, title: 'Recordar SQLModel', content: 'ORM per a FastAPI', tag: 'backend' },
  { id: 3, title: 'Estudiar UX', content: 'IPO, ISO 9241 i factors humans', tag: 'disseny' },
];

const sampleTasks: Task[] = [
  { id: 1, title: 'Repassar JSX', done: false },
  { id: 2, title: 'Instal·lar Vite', done: true },
];

export default function App() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);

  function addNote() {
    const nextId =
      notes.length === 0 ? 1 : Math.max(...notes.map((note) => note.id)) + 1;
    const newNote: Note = {
      id: nextId,
      title: `Nota ${nextId}`,
      content: 'Contingut de prova',
      tag: 'general',
    };
    setNotes([...notes, newNote]);
  }

  function deleteNote(id: number) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <>
      <Header />
      <main>
        <button type="button" onClick={addNote}>
          Afegir nota
        </button>
        <NoteList notes={notes} onDelete={deleteNote} />
        <NoteStats notes={notes} />
        <TaskToggle tasks={sampleTasks} />
      </main>
    </>
  );
}