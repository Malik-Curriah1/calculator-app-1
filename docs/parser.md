# Expression Parser Documentation

## Overview

The calculator uses a recursive-descent parser to evaluate mathematical expressions. The parser supports basic arithmetic operations with proper operator precedence and parentheses grouping.

## Grammar

```ebnf
Expr    → Term Expr'
Expr'   → ("+" Term Expr') | ("-" Term Expr') | ε
Term    → Factor Term'
Term'   → ("*" Factor Term') | ("/" Factor Term') | ε
Factor  → Number | "(" Expr ")"
Number  → Digit+ ("." Digit+)?
Digit   → [0-9]
```

## Operator Precedence

1. **Parentheses** `()` - Highest precedence
2. **Multiplication/Division** `*`, `/` - Left associative
3. **Addition/Subtraction** `+`, `-` - Left associative

## API Reference

### `evaluateExpression(input: string): number`

Evaluates a mathematical expression and returns the result.

**Parameters:**
- `input` (string): Mathematical expression to evaluate

**Returns:**
- `number`: The calculated result

**Throws:**
- `SyntaxError`: For invalid expressions
- `Error`: For division by zero

**Example:**
```javascript
import { evaluateExpression } from './parser';

evaluateExpression('2 + 3 * 4');     // Returns 14
evaluateExpression('(2 + 3) * 4');   // Returns 20
evaluateExpression('10 / 2');        // Returns 5
```

### `safeEvaluate(input: string): { value: number | null, error: string | null }`

Safely evaluates an expression without throwing errors.

**Parameters:**
- `input` (string): Mathematical expression to evaluate

**Returns:**
- `object`: Result object with `value` and `error` properties

**Example:**
```javascript
import { safeEvaluate } from './parser';

const result = safeEvaluate('2 + 3 * 4');
console.log(result.value);  // 14
console.log(result.error);  // null

const error = safeEvaluate('2 + * 3');
console.log(error.value);   // null
console.log(error.error);   // "Unexpected token MULT"
```

## Token Types

| Token | Description | Example |
|-------|-------------|---------|
| `NUM` | Number (integer or decimal) | `123`, `45.67` |
| `PLUS` | Addition operator | `+` |
| `MINUS` | Subtraction operator | `-` |
| `MULT` | Multiplication operator | `*` |
| `DIV` | Division operator | `/` |
| `LPAREN` | Left parenthesis | `(` |
| `RPAREN` | Right parenthesis | `)` |
| `EOF` | End of input | (internal) |

## Error Handling

The parser provides detailed error messages for common issues:

- **Unexpected character**: Invalid characters in input
- **Unexpected token**: Invalid token sequence
- **Missing closing parenthesis**: Unmatched parentheses
- **Division by zero**: Attempt to divide by zero
- **Result is not finite**: Invalid mathematical result

## Examples

### Valid Expressions
```javascript
'2 + 3'           // 5
'10 - 4'          // 6
'3 * 4'           // 12
'15 / 3'          // 5
'2 + 3 * 4'       // 14 (precedence)
'(2 + 3) * 4'     // 20 (parentheses)
'3.14 + 2.86'     // 6 (decimals)
'((1 + 2) * 3)'   // 9 (nested parentheses)
```

### Invalid Expressions
```javascript
'2 + * 3'         // SyntaxError: Unexpected token MULT
'2 + 3)'          // SyntaxError: Missing closing parenthesis
'2 / 0'           // Error: Division by zero
'2 +'             // SyntaxError: Unexpected end of input
```

## Implementation Details

The parser is implemented using a recursive-descent approach with separate functions for each grammar rule:

- `tokenize()`: Converts input string into tokens
- `parseExpr()`: Handles addition and subtraction
- `parseTerm()`: Handles multiplication and division
- `parseFactor()`: Handles numbers and parentheses

This approach ensures proper operator precedence and clear error reporting.
