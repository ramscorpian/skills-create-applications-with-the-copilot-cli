#!/usr/bin/env node
/**
 * Node.js CLI Calculator
 *
 * Supported operations:
 *   add       (+)  Addition:       a + b
 *   subtract  (-)  Subtraction:    a - b
 *   multiply  (*)  Multiplication: a * b
 *   divide    (/)  Division:       a / b (division by zero is rejected)
 *   modulo    (%)  Modulo:         remainder of a / b (modulo by zero is rejected)
 *   power     (^)  Exponentiation: base raised to the exponent
 *   sqrt           Square root:    square root of n (negative input is rejected)
 *
 * Usage: node src/calculator.js <operation> <number1> [number2]
 * Example: node src/calculator.js add 2 3
 *          node src/calculator.js sqrt 16
 */

// Addition
function add(a, b) {
  return a + b;
}

// Subtraction
function subtract(a, b) {
  return a - b;
}

// Multiplication
function multiply(a, b) {
  return a * b;
}

// Division
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }
  return a / b;
}

// Modulo: remainder of a divided by b
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }
  return a % b;
}

// Exponentiation: base raised to the exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root: square root of n
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Square root of a negative number is not allowed.');
  }
  return Math.sqrt(n);
}

// Operations taking a single operand
const unaryOperations = { sqrt: squareRoot };

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  power, '^': power,
};

function usage() {
  return 'Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <number1> <number2>\n       node src/calculator.js sqrt <number>';
}

function main(args) {
  const op = args[0];
  const isUnary = Object.prototype.hasOwnProperty.call(unaryOperations, op);
  const fn = isUnary
    ? unaryOperations[op]
    : Object.prototype.hasOwnProperty.call(operations, op) ? operations[op] : undefined;
  if (!fn) {
    console.error(`Error: unknown operation "${op}".\n${usage()}`);
    return 1;
  }

  const operands = args.slice(1);
  if (operands.length !== (isUnary ? 1 : 2)) {
    console.error(usage());
    return 1;
  }

  const nums = operands.map((raw) => (raw.trim() === '' ? NaN : Number(raw)));
  if (!nums.every(Number.isFinite)) {
    console.error('Error: operands must be valid numbers.');
    return 1;
  }

  try {
    console.log(fn(...nums));
    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
