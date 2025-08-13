import { useState } from "react";
import './App.css'
import ToDoForm from './components/ToDoForm';

// interface.tsなどから型をインポートしていると仮定
import type{ Todo } from './interface';
//typeをインポートするのかコンポーネントをインポートするのかの違いを明記しておく必要がある．

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Reactの勉強', completed: false },
    { id: 2, text: '買い物に行く', completed: true },
    { id: 3, text: '部屋の掃除', completed: false },
  ]);

  const addTodo = (text: string) => {
    const newTodo: Todo = { // 「newTodo」と定義
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  return (
    <div className="app">
      <h1>ToDo App</h1>
      <ToDoForm addTodo={addTodo} />
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App