import assert from "node:assert/strict";
import { Stack, Queue, LinkedList } from "../src/index.js";

// Stack checks
const stack = new Stack();
assert.equal(stack.isEmpty(), true);
stack.push(1);
stack.push(2);
assert.equal(stack.peek(), 2);
assert.equal(stack.pop(), 2);
assert.equal(stack.size(), 1);
stack.clear();
assert.equal(stack.isEmpty(), true);

// Queue checks
const queue = new Queue();
queue.enqueue("first");
queue.enqueue("second");
assert.equal(queue.front(), "first");
assert.equal(queue.rear(), "second");
assert.equal(queue.dequeue(), "first");
assert.equal(queue.size(), 1);
queue.clear();
assert.equal(queue.isEmpty(), true);

// Linked list checks
const list = new LinkedList();
list.append(2);
list.prepend(1);
list.append(4);
list.insertAt(2, 3);
assert.deepEqual(list.toArray(), [1, 2, 3, 4]);
assert.equal(list.get(2), 3);
assert.equal(list.find(4).value, 4);
assert.equal(list.remove(2), true);
assert.equal(list.removeAt(1), 3);
assert.deepEqual(list.toArray(), [1, 4]);
assert.equal(list.size(), 2);
list.clear();
assert.equal(list.isEmpty(), true);

console.log("All tests passed successfully.");
