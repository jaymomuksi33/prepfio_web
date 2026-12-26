'use client';

import { useRef, useState } from 'react';
import { calculate, CALCULATOR } from '@/modules/practice/lib/calculator';

const KEYS = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+', 'AC', '⌫'];

/** The design's basic calculator, offered beside mathematics questions. */
export function CalculatorButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [calculator, setCalculator] = useState(CALCULATOR);

  return (
    <>
      <button type="button" className="button outline small-button" onClick={() => dialog.current?.showModal()}>
        Calculator
      </button>
      <dialog id="calculator-dialog" ref={dialog} aria-label="Calculator">
        <form method="dialog">
          <button className="dialog-x" aria-label="Close calculator">×</button>
        </form>
        <h2>Calculator</h2>
        <p>Basic calculator for practice.</p>
        <output id="calc-display" aria-live="polite">{calculator.value}</output>
        <div className="calc-keys">
          {KEYS.map((key) => (
            <button type="button" key={key} data-calc={key} onClick={() => setCalculator((current) => calculate(current, key))}>
              {key}
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}
