import { useSelector,useDispatch } from "react-redux";
import {increment,decrement,incrementByAmount,reset,multiplyByAmount,divideByAmount} from "./features/counterSlice";
import "./App.css";

export default function Counter() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <div className="card">
            <h1 className="counter-display">Counter: {count}</h1>
            <div className="button-grid">
                <button className="btn primary" onClick={() => dispatch(increment())}>Increment</button>
                <button className="btn danger" onClick={() => dispatch(decrement())}>Decrement</button>
                <button className="btn secondary" onClick={() => dispatch(incrementByAmount(5))}>+5</button>
                <button className="btn secondary" onClick={() => dispatch(multiplyByAmount(2))}>x2</button>
                <button className="btn secondary" onClick={() => dispatch(divideByAmount(2))}>/2</button>
                <button className="btn warning" onClick={() => dispatch(reset())}>Reset</button>
            </div>
        </div>
    );
}