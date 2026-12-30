# Architecture Documentation

## 1. Overall architecture

The project is organized into separate modules. Each data structure has its own directory and implementation file. This separation makes the code easier to understand, maintain, and reuse.

## 2. Directory and file responsibilities

- `src/stack/Stack.js`: implements the Stack class and its LIFO operations.
- `src/queue/Queue.js`: implements the Queue class and its FIFO operations.
- `src/linked-list/Node.js`: defines a Node containing a value and a `next` reference.
- `src/linked-list/LinkedList.js`: implements the singly linked list using Node objects.
- `src/index.js`: central entry point that exports the public classes.
- `examples/usage.js`: demonstrates how to create and use each data structure.
- `tests/run-tests.js`: performs basic checks using Node.js's built-in assertion module.
- `package.json`: stores package metadata, module configuration, exports, and npm scripts.
- `README.md`: explains installation, imports, and usage.
- `LICENSE`: states the terms under which the project may be used.
- `.gitignore`: lists generated or private files Git should not track.

## 3. How the data structures are implemented

### Stack

The Stack stores values in a JavaScript array. `push` adds to the end, while `pop` removes from the end. Therefore, the last value added is the first one removed (LIFO).

### Queue

The Queue stores values in a JavaScript array. `enqueue` adds to the end, while `dequeue` removes from the beginning. Therefore, the first value added is the first one removed (FIFO).

### Singly Linked List

The LinkedList stores a reference to its first node, called `head`, and tracks the number of nodes using `length`. Each Node contains `value` and `next`. The `next` property points to the following node or `null` when there is no following node.

## 4. Purpose of the central index.js

`src/index.js` exports Stack, Queue, LinkedList, and Node. It gives users one central location from which to import the library's public classes.

## 5. How the package exposes its public interface

The `package.json` file sets `"type": "module"` so Node.js treats `.js` files as ES modules. Its `exports` field points to the central entry point and optional individual module entry points. A consumer can import the public classes from the package name.

## 6. Important design decisions

- Each data structure is implemented in a separate class, as required.
- The linked list uses a separate Node class.
- The classes manage their own internal data.
- ES module syntax (`import` and `export`) is used consistently.
- No external data-structure library or runtime dependency is used.
- Invalid linked-list indexes produce a `RangeError`, rather than silently changing the list.
- Empty Stack and Queue removal/access methods return `undefined`, matching the behavior of the underlying array operations.
