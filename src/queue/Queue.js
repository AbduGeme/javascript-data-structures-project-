/**
 * Queue: a linear data structure that follows FIFO
 * (First In, First Out).
 */
export class Queue {
  constructor() {
    this.items = [];
  }

  // Add a value to the end of the queue.
  enqueue(value) {
    this.items.push(value);
  }

  // Remove and return the first value. Returns undefined if empty.
  dequeue() {
    return this.items.shift();
  }

  // Return the first value without removing it.
  front() {
    return this.items[0];
  }

  // Return the last value without removing it.
  rear() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  clear() {
    this.items = [];
  }
}
