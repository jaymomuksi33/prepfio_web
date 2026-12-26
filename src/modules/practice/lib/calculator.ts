type Operator = '+' | '−' | '×' | '÷';

export interface Calculator {
  readonly value: string;
  readonly left: number | null;
  readonly operator: Operator | null;
  /** Whether the next digit starts a new number. */
  readonly fresh: boolean;
}

export const CALCULATOR: Calculator = { value: '0', left: null, operator: null, fresh: true };

const MAX_DIGITS = 14;

function isOperator(key: string): key is Operator {
  return key === '+' || key === '−' || key === '×' || key === '÷';
}

function compute(state: Calculator): Calculator {
  if (state.operator === null || state.left === null) return state;
  const a = state.left;
  const b = Number(state.value);
  const result = state.operator === '+' ? a + b : state.operator === '−' ? a - b : state.operator === '×' ? a * b : b === 0 ? NaN : a / b;
  // Twelve significant digits hide binary rounding, so 0.1 + 0.2 reads 0.3.
  const value = Number.isFinite(result) ? String(Number(result.toPrecision(12))) : 'Error';

  return { value, left: null, operator: null, fresh: true };
}

/** One press of a key of the basic calculator. */
export function calculate(state: Calculator, key: string): Calculator {
  if (key === 'AC') return CALCULATOR;
  if (key === '⌫') return { ...state, value: state.value.slice(0, -1) || '0', fresh: false };
  if (key === '=') return compute(state);
  if (isOperator(key)) {
    const base = state.operator !== null && !state.fresh ? compute(state) : state;

    return { ...base, left: Number(base.value), operator: key, fresh: true };
  }
  if (state.fresh || state.value === 'Error') return { ...state, value: key === '.' ? '0.' : key, fresh: false };
  if (key === '.') return state.value.includes('.') ? state : { ...state, value: `${state.value}.` };
  if (state.value.length >= MAX_DIGITS) return state;

  return { ...state, value: state.value === '0' ? key : state.value + key };
}
