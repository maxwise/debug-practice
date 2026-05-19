import React, { useState } from 'react';
import Counter from './Counter';

function App() {
  const [todos, setTodos] = useState(['Learn React', 'Debug with DevTools']);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, newTodo.trim()]);
      setNewTodo('');
    }
  };

  return (
    <div className="app">
      <h1>React Debugging Demo App — FIXED VERSION</h1>
      <p>
        All bugs have been resolved. This version demonstrates correct state management and prop passing.
        <br />
        Open React DevTools to inspect the clean component tree, state, and props.
      </p>

      <Counter />

      <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <h2>Todo List</h2>
        <input 
          type="text" 
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)} 
          placeholder="Add new todo"
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button onClick={addTodo}>Add Todo</button>
        
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
        <p style={{fontSize: '0.8em', color: '#666'}}>
          Tip: Try the Profiler tab in React DevTools while interacting with the app.
        </p>
      </div>
    </div>
  );
}

export default App;