import { Node } from "./Node.js";

/**
 * Singly Linked List: each node stores a value and points to the next node.
 */
export class LinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  // Add a value to the end of the list.
  append(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = newNode;
    }

    this.length++;
  }

  // Add a value to the beginning of the list.
  prepend(value) {
    const newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
  }

  // Insert a value at an index (0 means the beginning).
  insertAt(index, value) {
    if (!Number.isInteger(index) || index < 0 || index > this.length) {
      throw new RangeError("Index is outside the list.");
    }

    if (index === 0) {
      this.prepend(value);
      return;
    }

    const newNode = new Node(value);
    let current = this.head;

    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    newNode.next = current.next;
    current.next = newNode;
    this.length++;
  }

  // Remove the first node whose value matches; return true if removed.
  remove(value) {
    if (this.head === null) return false;

    if (this.head.value === value) {
      this.head = this.head.next;
      this.length--;
      return true;
    }

    let current = this.head;
    while (current.next !== null && current.next.value !== value) {
      current = current.next;
    }

    if (current.next === null) return false;

    current.next = current.next.next;
    this.length--;
    return true;
  }

  // Remove and return the value at an index.
  removeAt(index) {
    this._validateExistingIndex(index);

    let removedNode;

    if (index === 0) {
      removedNode = this.head;
      this.head = this.head.next;
    } else {
      let current = this.head;
      for (let i = 0; i < index - 1; i++) {
        current = current.next;
      }
      removedNode = current.next;
      current.next = removedNode.next;
    }

    this.length--;
    return removedNode.value;
  }

  // Return the first node containing value, or null if not found.
  find(value) {
    let current = this.head;

    while (current !== null) {
      if (current.value === value) return current;
      current = current.next;
    }

    return null;
  }

  // Return the value at an index.
  get(index) {
    this._validateExistingIndex(index);

    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current.value;
  }

  size() {
    return this.length;
  }

  isEmpty() {
    return this.length === 0;
  }

  clear() {
    this.head = null;
    this.length = 0;
  }

  // Convert the linked list values into a normal JavaScript array.
  toArray() {
    const values = [];
    let current = this.head;

    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }

    return values;
  }

  _validateExistingIndex(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.length) {
      throw new RangeError("Index is outside the list.");
    }
  }
}
