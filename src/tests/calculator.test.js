const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('handles negatives', () => {
    expect(add(-2, -3)).toBe(-5);
    expect(add(-2, 3)).toBe(1);
  });
  test('handles zero', () => expect(add(0, 7)).toBe(7));
  test('handles decimals', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
  test('handles large numbers', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('result can be negative', () => expect(subtract(4, 10)).toBe(-6));
  test('handles negatives', () => expect(subtract(-5, -3)).toBe(-2));
  test('handles zero', () => expect(subtract(5, 0)).toBe(5));
  test('handles decimals', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('handles negatives', () => {
    expect(multiply(-4, 3)).toBe(-12);
    expect(multiply(-4, -3)).toBe(12);
  });
  test('multiplying by zero gives zero', () => expect(multiply(99, 0)).toBe(0));
  test('handles decimals', () => expect(multiply(2.5, 4)).toBe(10));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('handles negatives', () => {
    expect(divide(-20, 5)).toBe(-4);
    expect(divide(-20, -5)).toBe(4);
  });
  test('returns decimal results', () => expect(divide(1, 4)).toBe(0.25));
  test('zero divided by a number is zero', () => expect(divide(0, 5)).toBe(0));
  test('throws on division by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero is not allowed.');
  });
  test('throws on zero divided by zero', () => {
    expect(() => divide(0, 0)).toThrow('Division by zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('exact division gives zero', () => expect(modulo(10, 5)).toBe(0));
  test('dividend smaller than divisor returns dividend', () => expect(modulo(2, 5)).toBe(2));
  test('sign follows the dividend', () => {
    expect(modulo(-5, 3)).toBe(-2);
    expect(modulo(5, -3)).toBe(2);
  });
  test('handles decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('zero modulo a number is zero', () => expect(modulo(0, 3)).toBe(0));
  test('throws on modulo by zero', () => {
    expect(() => modulo(5, 0)).toThrow('Modulo by zero is not allowed.');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent of zero gives one', () => {
    expect(power(5, 0)).toBe(1);
    expect(power(0, 0)).toBe(1);
  });
  test('exponent of one returns the base', () => expect(power(7, 1)).toBe(7));
  test('negative exponent gives a reciprocal', () => expect(power(2, -2)).toBe(0.25));
  test('negative base', () => {
    expect(power(-2, 3)).toBe(-8);
    expect(power(-2, 2)).toBe(4);
  });
  test('fractional exponent is a root', () => expect(power(9, 0.5)).toBe(3));
  test('zero base with positive exponent is zero', () => expect(power(0, 5)).toBe(0));
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('non-perfect square', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimal input', () => expect(squareRoot(0.25)).toBe(0.5));
  test('throws on negative numbers', () => {
    expect(() => squareRoot(-4)).toThrow('Square root of a negative number is not allowed.');
  });
});

describe('CLI', () => {
  const { spawnSync } = require('child_process');
  const path = require('path');
  const run = (...args) =>
    spawnSync('node', [path.join(__dirname, '..', 'calculator.js'), ...args], { encoding: 'utf8' });

  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['+', '2', '3'], '5'],
    [['modulo', '5', '2'], '1'],
    [['%', '5', '2'], '1'],
    [['power', '2', '3'], '8'],
    [['^', '2', '3'], '8'],
    [['sqrt', '16'], '4'],
  ])('%j prints %s', (args, expected) => {
    const r = run(...args);
    expect(r.stdout.trim()).toBe(expected);
    expect(r.status).toBe(0);
  });

  test('division by zero reports an error and exits 1', () => {
    const r = run('divide', '5', '0');
    expect(r.stderr).toMatch(/Division by zero/);
    expect(r.status).toBe(1);
  });

  test('modulo by zero reports an error and exits 1', () => {
    const r = run('modulo', '5', '0');
    expect(r.stderr).toMatch(/Modulo by zero/);
    expect(r.status).toBe(1);
  });

  test('square root of a negative number reports an error and exits 1', () => {
    const r = run('sqrt', '-4');
    expect(r.stderr).toMatch(/negative number/);
    expect(r.status).toBe(1);
  });

  test('sqrt requires exactly one operand', () => {
    const r = run('sqrt', '4', '2');
    expect(r.stderr).toMatch(/Usage/);
    expect(r.status).toBe(1);
  });

  test('invalid number reports an error', () => {
    const r = run('add', 'x', '1');
    expect(r.stderr).toMatch(/valid numbers/);
    expect(r.status).toBe(1);
  });

  test('unknown operation reports an error', () => {
    const r = run('foo', '2', '3');
    expect(r.stderr).toMatch(/unknown operation/);
    expect(r.status).toBe(1);
  });

  test('wrong argument count prints usage', () => {
    const r = run('add', '1');
    expect(r.stderr).toMatch(/Usage/);
    expect(r.status).toBe(1);
  });
});
