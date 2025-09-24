import React, { useState } from 'react';
import { safeEvaluate } from '../lib/parser';
import useHistory from '../hooks/useHistory';
import './Calculator.css';

const BUTTONS = [
  ['7','8','9','/'],
  ['4','5','6','*'],
  ['1','2','3','-'],
  ['0','.','=','+']
];

const PARENTHESES_BUTTONS = ['(', ')'];

export default function Calculator() {
  const [expr, setExpr] = useState('');
  const [lastResult, setLastResult] = useState(null);
  const { history, push, clear, removeAt } = useHistory([]);

  function onButton(value) {
    if (value === '=') {
      const { value: v, error } = safeEvaluate(expr);
      if (!error) {
        // Add to history with parentheses around expression
        push({ expr: `(${expr})`, result: v, at: Date.now() });
        setLastResult(v);
        // Keep expression in top field, don't replace it
      } else {
        setLastResult(error);
      }
      return;
    }
    setExpr((e) => e + value);
  }

  function onClear() {
    setExpr('');
    setLastResult(null);
  }

  function onUndo() {
    setExpr((e) => e.slice(0, -1));
  }

  return (
    <div className="calculator-root">
      <div className="calculator">
        <div className="display" aria-live="polite">
          <div className="expression" data-testid="display-expression">{expr || '0'}</div>
          <div className="value" data-testid="display-value">{lastResult !== null ? lastResult : ''}</div>
        </div>

        <div className="keypad">
          <div className="row">
            <button onClick={onClear}>AC</button>
            <button onClick={onUndo}>DEL</button>
          </div>
          <div className="row">
            {PARENTHESES_BUTTONS.map((b) => (
              <button key={b} onClick={() => onButton(b)} aria-label={`key ${b}`}>{b}</button>
            ))}
          </div>
          {BUTTONS.map((row, ri) => (
            <div className="row" key={ri}>
              {row.map((b) => (
                <button key={b} onClick={() => onButton(b)} aria-label={`key ${b}`}>{b}</button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <aside className="history">
        <h3>History</h3>
        <button onClick={clear}>Clear</button>
        <ul>
          {history.map((h, i) => (
            <li key={i}>
              <div className="hist-row">
                <span className="hist-expr">{h.expr} = {h.result}</span>
                <button className="delete" onClick={() => removeAt(i)} aria-label={`delete history ${i}`}>×</button>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}


