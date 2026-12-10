// frontend/src/App.tsx
import type { Note } from './types';
import Header from './components/Header';
import NoteList from './components/NoteList';
import NoteStats from './components/NoteStats';
import TaskCard from './components/TaskCard';

const sampleNotes: Note[] = [
  { id: 1, title: 'Aprendre React', content: 'JSX, components i props', tag: 'frontend' },
  { id: 2, title: 'Recordar SQLModel', content: 'ORM per a FastAPI', tag: 'backend' },
  { id: 3, title: 'Estudiar UX', content: 'IPO, ISO 9241 i factors humans', tag: 'disseny' },
];

export default function App() {
  return (
    <>
      <Header />
      <main>
        <NoteList notes={sampleNotes} />
        <NoteStats notes={sampleNotes} />
        <TaskCard task={{ id: 1, title: 'Repassar JSX', done: false }} />
      </main>
    </>
  );
}