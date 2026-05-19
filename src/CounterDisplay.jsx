import React from 'react';

function CounterDisplay({ count }) {
  // ✅ FIXED: Correctly destructures the 'count' prop that is now being passed
  return (
    <div className="display">
      Current Count: {count}
      <br />
      <small>Prop and state are now in sync!</small>
    </div>
  );
}

export default CounterDisplay;