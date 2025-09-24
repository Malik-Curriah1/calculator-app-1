// tokenizer + recursive-descent parser for calculator expressions
// Supports: + - * / ( ) and decimal numbers

function tokenize(input) {
  const tokens = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      i += 1;
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(input[i + 1] || ''))) {
      let start = i;
      // integer part
      while (i < input.length && /[0-9]/.test(input[i])) i += 1;
      // decimal part
      if (input[i] === '.') {
        i += 1;
        while (i < input.length && /[0-9]/.test(input[i])) i += 1;
      }
      const raw = input.slice(start, i);
      tokens.push({ type: 'NUM', value: Number(raw), raw });
      continue;
    }
    switch (ch) {
      case '+': tokens.push({ type: 'PLUS' }); break;
      case '-': tokens.push({ type: 'MINUS' }); break;
      case '*': tokens.push({ type: 'MULT' }); break;
      case '/': tokens.push({ type: 'DIV' }); break;
      case '(': tokens.push({ type: 'LPAREN' }); break;
      case ')': tokens.push({ type: 'RPAREN' }); break;
      default:
        throw new SyntaxError(`Unexpected character '${ch}' at position ${i}`);
    }
    i += 1;
  }
  tokens.push({ type: 'EOF' });
  return tokens;
}

function Parser(tokens) {
  let pos = 0;

  function current() {
    return tokens[pos];
  }

  function consume(expected) {
    const tok = tokens[pos];
    if (!expected || tok.type === expected) {
      pos += 1;
      return tok;
    }
    throw new SyntaxError(`Expected ${expected} but found ${tok.type}`);
  }

  // Factor -> Number | '(' Expr ')'
  function parseFactor() {
    const tok = current();
    if (tok.type === 'NUM') {
      consume('NUM');
      return tok.value;
    }
    if (tok.type === 'LPAREN') {
      consume('LPAREN');
      const v = parseExpr();
      if (current().type !== 'RPAREN') throw new SyntaxError('Missing closing parenthesis');
      consume('RPAREN');
      return v;
    }
    throw new SyntaxError(`Unexpected token ${tok.type}`);
  }

  // Term -> Factor ( ('*'|'/') Factor )*
  function parseTerm() {
    let value = parseFactor();
    while (current().type === 'MULT' || current().type === 'DIV') {
      const op = consume(current().type);
      const rhs = parseFactor();
      if (op.type === 'MULT') value = value * rhs;
      else {
        if (rhs === 0) throw new Error('Division by zero');
        value = value / rhs;
      }
    }
    return value;
  }

  // Expr -> Term ( ('+'|'-') Term )*
  function parseExpr() {
    let value = parseTerm();
    while (current().type === 'PLUS' || current().type === 'MINUS') {
      const op = consume(current().type);
      const rhs = parseTerm();
      if (op.type === 'PLUS') value = value + rhs;
      else value = value - rhs;
    }
    return value;
  }

  const result = parseExpr();
  if (current().type !== 'EOF') throw new SyntaxError('Unexpected input after end of expression');
  return result;
}

export function evaluateExpression(input) {
  if (typeof input !== 'string') throw new TypeError('Input must be a string');
  const tokens = tokenize(input);
  return Parser(tokens);
}

export function safeEvaluate(input) {
  try {
    const value = evaluateExpression(input);
    if (!isFinite(value)) return { value: null, error: 'Result is not a finite number' };
    return { value, error: null };
  } catch (err) {
    return { value: null, error: err.message || String(err) };
  }
}

export default evaluateExpression;


