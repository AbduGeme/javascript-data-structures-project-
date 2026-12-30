/**
 * Stack: a linear data structure that follows LIFO
 * (Last In, First Out).
 */
export class Stack {
  constructor() {
    this.items = [];
  }

  // Add a value to the top of the stack.
  push(value) {
    this.items.push(value);
  }

  // Remove and return the top value. Returns undefined if empty.
  pop() {
    return this.items.pop();
  }

  // Return the top value without removing it.
  peek() {
    return this.items[this.items.length - 1];
  }

  // Check whether the stack contains no elements.
  isEmpty() {
    return this.items.length === 0;
  }

  // Return the number of elements.
  size() {
    return this.items.length;
  }

  // Remove all elements.
  clear() {
    this.items = [];
  }
}
