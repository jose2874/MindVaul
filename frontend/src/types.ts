export interface Note {
  id: number;
  title: string;
  content: string;
  tag: string;
}

export interface Task {
  id: number;
  title: string;
  done: boolean;
}