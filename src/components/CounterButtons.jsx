import React from 'react';

function CounterButtons({ onIncrement, onDecrement, onReset }) {
  return (
    <div className="button-group">
      <button className="btn increment" onClick={onIncrement}>
        Increase
      </button>

      <button className="btn decrement" onClick={onDecrement}>
        Decrease
      </button>

      <button className="btn reset" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

export default CounterButtons;
