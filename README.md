# React Debugging Sample Application

## Overview
This is a sample React application designed for practicing debugging with React Developer Tools. It contains intentional bugs related to state management and props passing.

## Setup Instructions

1. **Create a new Vite React project** (recommended):
   ```bash
   npm create vite@latest my-debug-app -- --template react
   cd my-debug-app
   npm install
   ```

2. **Replace the files** with the ones from this sample:
   - Copy `package.json`, `vite.config.js` (optional if using default)
   - Replace `src/main.jsx`, `src/App.jsx`, `src/index.css`
   - Add `src/Counter.jsx` and `src/CounterDisplay.jsx`
   - Or simply copy the entire `src/` folder contents.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open the URL (usually http://localhost:5173) in your browser (Chrome or Firefox recommended).

4. **Install React Developer Tools**:
   - Chrome: Search for "React Developer Tools" in Chrome Web Store and install.
   - Firefox: Search in Firefox Add-ons.
   - After installation, open DevTools (F12 or Cmd+Opt+I), you should see a new "Components" and "Profiler" tab (or React tab in older versions).

## The Bugs (to discover during debugging)

### Bug 1: State Not Updating (in Counter.jsx)
- **Issue**: The `increment` function directly assigns to the `count` variable instead of using `setCount()`. 
- **Symptoms**: Clicking "Increment" does nothing visible. State value in DevTools stays at initial value. Console may log but UI doesn't update.
- **How DevTools helps**: 
  - Go to Components tab.
  - Select the `Counter` component in the tree.
  - Observe the `Hooks` section → State: count remains 0 even after clicks.
  - You can even manually edit the state value in DevTools to test (click the edit icon next to state).

### Bug 2: Prop Name Mismatch (Counter.jsx → CounterDisplay.jsx)
- **Issue**: `Counter` passes `value={count}` to `CounterDisplay`, but `CounterDisplay` destructures `{ count }`.
- **Symptoms**: The display always shows "Current Count: undefined" regardless of actual count.
- **How DevTools helps**:
  - In Components tree, expand to find `CounterDisplay`.
  - Inspect its `props`: You will see `{ value: 0 }` (or whatever current).
  - But the component renders using `count` which is undefined.
  - This mismatch is clear when comparing passed props vs. what the code expects/uses.

### Other Observations
- The Todo list uses `index` as key (not ideal for dynamic lists, can lead to bugs if items reorder or have state).
- You can use the Profiler tab to record interactions and see which components re-render and why.
- Enable "Highlight updates" in DevTools settings (gear icon) to visually see renders on screen.

## Debugging Process (Step-by-Step)

1. **Set up and run** the app as above.
2. **Open React DevTools** and switch to **Components** tab.
3. **Inspect the component tree**: You should see `App` > `Counter` > `CounterDisplay`, and `App` rendering the todo list items.
4. **Identify issues**:
   - Click Increment multiple times → observe no change in UI or in DevTools state for Counter.
   - Look at CounterDisplay props vs rendered output.
5. **Diagnose**:
   - Use state inspection and live editing in DevTools to confirm state management issue.
   - Compare props passed vs. destructured in child.
6. **Fix the code** (see Fixed versions below or edit directly):
   - In `Counter.jsx`: Change increment to use `setCount(count + 1)` or better `setCount(prevCount => prevCount + 1)`.
   - In `Counter.jsx` or `CounterDisplay.jsx`: Align prop name, e.g., change to pass `count={count}` or destructure `{ value }` and use `value`.
7. **Verify**:
   - After fixes and hot reload (or refresh), click Increment → count updates in UI and DevTools.
   - Display shows correct number.
   - No more mismatches.
   - Test reset button.
   - Use Profiler or highlight to confirm efficient renders.
8. **Document**: Note the symptoms, root cause (e.g., not using React state setter, prop drilling/naming error), and the fix applied.

## Fixed Code Snippets

### Fixed Counter.jsx (key changes)
```jsx
const increment = () => {
  setCount(prev => prev + 1);  // Correct way
  // or setCount(count + 1); but functional updater is safer for async
};
...
<CounterDisplay count={count} />  // Match the expected prop name
```

### Fixed CounterDisplay.jsx
```jsx
function CounterDisplay({ count }) {
  return <div className="display">Current Count: {count}</div>;
}
```

Or alternatively keep `value` and destructure `{ value: count }` or use `value` directly.

## Verification After Fix
- Application updates correctly on interactions.
- DevTools shows correct, updating state values.
- Props match what components expect and use.
- No unexpected behaviors or console errors related to these issues.
- Component tree and Profiler confirm proper re-renders only when needed.

## Additional Tips for React DevTools
- **Components tab**: Browse tree, inspect props, state, hooks, context. Edit values live.
- **Profiler tab**: Record performance, see commit times, why components rendered (props/state change?).
- **Settings** : Highlight updates, hide components, etc.
- Search components by name.
- For lists, inspect each list item component if they were stateful.

This exercise demonstrates real-world debugging: observing symptoms in UI/DevTools → root cause analysis → targeted fixes → verification.

Happy debugging! 
