import React, { useState } from 'react';
import CounterDisplay from './CounterDisplay';

function Counter() {
  const [count, setCount] = useState(0);

  // BUG 1: Incorrect state update - direct assignment instead of using the setter function.
  // This will NOT trigger a re-render, and state in DevTools will not update.
  const increment = () => {
    count = count + 1;  // Wrong! Mutating local variable, not state.
    console.log('Increment called, count is now:', count);
    // Missing: setCount(count + 1); or setCount(prev => prev + 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter">
      <h2>Counter Component</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={reset}>Reset</button>
      
      {/* BUG 2: Prop name mismatch - passing 'value' but child expects 'count' */}
      <CounterDisplay value={count} />
      
      <p style={{fontSize: '0.8em', color: '#666'}}>
        (Check React DevTools → Components tab to see the state and props)
      </p>
    </div>
  );
}

export default Counter;