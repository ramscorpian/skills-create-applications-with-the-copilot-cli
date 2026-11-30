#!/usr/bin/env node
/**
 * Node.js CLI Calculator
 *
 * Supported operations:
 *   add       (+)  Addition:       a + b
 *   subtract  (-)  Subtraction:    a - b
 *   multiply  (*)  Multiplication: a * b
 *   divide    (/)  Division:       a / b (division by zero is rejected)
 *
 * Usage: node src/calculator.js <operation> <number1> <number2>
 * Example: node src/calculator.js add 2 3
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

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply,
  divide, '/': divide,
};

function usage() {
  return 'Usage: node src/calculator.js <add|subtract|multiply|divide> <number1> <number2>';
}

function main(args) {
  if (args.length !== 3) {
    console.error(usage());
    return 1;
  }

  const [op, rawA, rawB] = args;
  const fn = Object.prototype.hasOwnProperty.call(operations, op) ? operations[op] : undefined;
  if (!fn) {
    console.error(`Error: unknown operation "${op}".\n${usage()}`);
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
    console.error('Error: both operands must be valid numbers.');
    return 1;
  }

  try {
    console.log(fn(a, b));
    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide };
