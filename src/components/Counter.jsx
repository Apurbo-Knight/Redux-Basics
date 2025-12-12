import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, decrementByAmount, increment, incrementByAmount } from "../redux/features/counter/counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.counter.value )
  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch(increment())
  }

  const handleDecrement = () => {
    dispatch(decrement())
  }

  const handleInrementBy5 = (number) => {
    dispatch(incrementByAmount(number))
  }
  const handleDecrementBy5 = (number) => {
    dispatch(decrementByAmount(number))
  }


  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-200">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Redux Counter App
      </h1>
      <div className="flex items-center gap-4">
        <button onClick={() => handleDecrementBy5(5)} className="bg-yellow-700 hover:bg-green-500 text-white text-xl font-semibold px-4 py-1">
          Increment By 5
        </button>
        <button onClick={handleIncrement} className="bg-green-700 hover:bg-green-500 text-white text-xl font-semibold px-4 py-1">
          +
        </button>
        <span>{count}</span>
        <button onClick={handleDecrement} className="bg-green-700 hover:bg-green-500 text-white text-xl font-semibold px-4 py-1">
          -
        </button>
        <button onClick={() => handleInrementBy5(5)} className="bg-yellow-700 hover:bg-green-500 text-white text-xl font-semibold px-4 py-1">
          Increment By 5
        </button>
      </div>
    </div>
  );
};

export default Counter;
