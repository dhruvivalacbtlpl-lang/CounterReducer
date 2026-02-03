import React, { useReducer } from 'react';
import CounterButtons from './components/CounterButtons.jsx';

// Reducer function
const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1;

    case 'DECREMENT':
      return state > 0 ? state - 1 : 0;

    case 'RESET':
      return 0;

    default:
      return state;
  }
};

function App() {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Counter App</h1>
      <p style={{ fontSize: '40px', margin: '20px 0' }}>{count}</p>

      <CounterButtons
        onIncrement={() => dispatch({ type: 'INCREMENT' })}
        onDecrement={() => dispatch({ type: 'DECREMENT' })}
        onReset={() => dispatch({ type: 'RESET' })}
      />
    </div>
  );
}

export default App;
