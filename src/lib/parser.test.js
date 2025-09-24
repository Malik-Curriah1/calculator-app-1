import { evaluateExpression, safeEvaluate } from './parser'

describe('evaluateExpression', () => {
  test('simple addition and precedence', () => {
    expect(evaluateExpression('1+2*3')).toBe(7)
    expect(evaluateExpression('(1+2)*3')).toBe(9)
  })

  test('decimals and subtraction/division', () => {
    expect(evaluateExpression('3.5-1.2')).toBeCloseTo(2.3)
    expect(evaluateExpression('10/2')).toBe(5)
  })

  test('division by zero via safeEvaluate', () => {
    const r = safeEvaluate('1/0')
    expect(r.error).toBeTruthy()
    expect(r.value).toBeNull()
  })

  test('invalid input throws', () => {
    expect(() => evaluateExpression('2+*3')).toThrow()
  })
})


