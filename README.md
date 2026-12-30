# JavaScript Data Structures Library

A reusable JavaScript library implementing three fundamental data structures: **Stack**, **Queue**, and **Singly Linked List**.

## Features

- Stack using the LIFO (Last In, First Out) principle.
- Queue using the FIFO (First In, First Out) principle.
- Singly linked list built from individual `Node` objects.
- ES module exports from one central entry point.
- No external dependencies.
- Runnable examples and basic automated checks.

## Requirements

- Node.js 18 or later (an ES-module-capable modern Node.js version).
- npm (included with Node.js).

## Installation

Clone or download this repository, open its folder in a terminal, and run:

```bash
npm install
```

There are no external dependencies, so this step mainly verifies the npm project setup.

## Importing

Inside another JavaScript file in this project, import the classes:

```js
import { Stack, Queue, LinkedList } from "./src/index.js";
```

When this package is installed in another Node.js project, use its package name:

```js
import { Stack, Queue, LinkedList } from "javascript-data-structures-library";
```

## Stack usage

A Stack follows LIFO: the last value added is the first value removed.

```js
import { Stack } from "./src/index.js";

const stack = new Stack();
stack.push(10);
stack.push(20);

console.log(stack.peek()); // 20
console.log(stack.pop());  // 20
console.log(stack.size()); // 1
```

Methods: `push(value)`, `pop()`, `peek()`, `isEmpty()`, `size()`, `clear()`.

## Queue usage

A Queue follows FIFO: the first value added is the first value removed.

```js
import { Queue } from "./src/index.js";

const queue = new Queue();
queue.enqueue("Ali");
queue.enqueue("Sara");

console.log(queue.front());  // Ali
console.log(queue.rear());   // Sara
console.log(queue.dequeue()); // Ali
console.log(queue.size());   // 1
```

Methods: `enqueue(value)`, `dequeue()`, `front()`, `rear()`, `isEmpty()`, `size()`, `clear()`.

## Linked List usage

A singly linked list consists of nodes. Each node stores a value and a reference to the next node.

```js
import { LinkedList } from "./src/index.js";

const list = new LinkedList();
list.append(10);
list.prepend(5);
list.insertAt(1, 7);

console.log(list.toArray()); // [5, 7, 10]
console.log(list.get(1));    // 7
console.log(list.find(10));  // Node containing 10
list.remove(7);
console.log(list.toArray()); // [5, 10]
```

Methods: `append(value)`, `prepend(value)`, `insertAt(index, value)`, `remove(value)`, `removeAt(index)`, `find(value)`, `get(index)`, `size()`, `isEmpty()`, `clear()`, `toArray()`.

`insertAt` accepts indexes from `0` through the current list size. `get` and `removeAt` accept indexes from `0` through `size - 1`. Invalid indexes throw a `RangeError`.

## Run the example

```bash
npm run demo
```

## Run the checks

```bash
npm test
```

## Project structure

```text
javascript-data-structures/
├── src/
│   ├── stack/Stack.js
│   ├── queue/Queue.js
│   ├── linked-list/Node.js
│   ├── linked-list/LinkedList.js
│   └── index.js
├── examples/usage.js
├── tests/run-tests.js
├── docs/architecture.md
├── .gitignore
├── package.json
├── README.md
└── LICENSE
```

## License

MIT. See the `LICENSE` file.
