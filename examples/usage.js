import { Stack, Queue, LinkedList } from "../src/index.js";

console.log("===== STACK (LIFO) =====");
const stack = new Stack();
stack.push("A");
stack.push("B");
stack.push("C");
console.log("After push:", stack); // internal object display
console.log("Top value:", stack.peek()); // C
console.log("Removed:", stack.pop()); // C
console.log("Size:", stack.size()); // 2
console.log("Empty?", stack.isEmpty()); // false
stack.clear();
console.log("After clear, empty?", stack.isEmpty()); // true

console.log("\n===== QUEUE (FIFO) =====");
const queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
console.log("First:", queue.front()); // A
console.log("Last:", queue.rear()); // C
console.log("Removed:", queue.dequeue()); // A
console.log("Size:", queue.size()); // 2
queue.clear();
console.log("After clear, empty?", queue.isEmpty()); // true

console.log("\n===== LINKED LIST =====");
const list = new LinkedList();
list.append(10);
list.append(20);
list.prepend(5);
list.insertAt(2, 15);
console.log("Values:", list.toArray()); // [5, 10, 15, 20]
console.log("Value at index 2:", list.get(2)); // 15
console.log("Find 20:", list.find(20)); // Node containing 20
console.log("Remove value 10:", list.remove(10)); // true
console.log("Remove at index 1:", list.removeAt(1)); // 15
console.log("Values now:", list.toArray()); // [5, 20]
console.log("Size:", list.size()); // 2
list.clear();
console.log("After clear, empty?", list.isEmpty()); // true
