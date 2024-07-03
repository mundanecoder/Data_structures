/**
 * Class representing a node in the circular doubly linked list.
 */
class Node {
  /**
   * Create a node.
   * @param {any} value - The value of the node.
   */
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

/**
 * Class representing a circular doubly linked list.
 */
class CircularDoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  /**
   * Insert a node at the beginning of the list.
   * @param {any} value - The value to insert.
   */
  insertionAtBeginning(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      newNode.next = newNode.prev = newNode;
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.head.prev = newNode;
      this.head = newNode;
    }
  }

  /**
   * Insert a node at a specific position in the list.
   * @param {any} value - The value to insert.
   * @param {number} pos - The position at which to insert the new node.
   */
  insertionAtAnywhere(value, pos) {
    const newNode = new Node(value);

    if (this.head === null) {
      newNode.next = newNode.prev = newNode;
      this.head = this.tail = newNode;
    } else {
      if (pos === 0) {
        this.insertionAtBeginning(value);
        return;
      }
      let current = this.head;
      let i = 0;

      while (i < pos - 1 && current.next !== this.head) {
        current = current.next;
        i++;
      }

      if (current.next === this.head) {
        this.insertionAtEnd(value);
        return;
      }

      newNode.prev = current;
      newNode.next = current.next;
      current.next.prev = newNode;
      current.next = newNode;
    }
  }

  /**
   * Delete a node by its value.
   * @param {any} value - The value of the node to delete.
   * @returns {number} - Returns -1 if the list is empty, otherwise undefined.
   */
  deleteNode(value) {
    if (this.head === null) {
      return -1;
    } else {
      let current = this.head;
      do {
        if (current.value === value) {
          if (current === this.head && current === this.tail) {
            this.head = this.tail = null;
          } else {
            current.prev.next = current.next;
            current.next.prev = current.prev;
            if (current === this.head) {
              this.head = current.next;
            }
            if (current === this.tail) {
              this.tail = current.prev;
            }
          }
          return;
        }
        current = current.next;
      } while (current !== this.head);
    }
  }

  /**
   * Insert a node at the end of the list.
   * @param {any} value - The value to insert.
   */
  insertionAtEnd(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      newNode.next = newNode.prev = newNode;
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      newNode.next = this.head;
      this.tail.next = newNode;
      this.head.prev = newNode;
      this.tail = newNode;
    }
  }

  /**
   * Print all values in the list.
   * @returns {number} - Returns -1 if the list is empty, otherwise undefined.
   */
  printAll() {
    if (this.head === null) {
      console.log("The list is empty.");
      return -1;
    } else {
      let current = this.head;
      const result = [];

      do {
        result.push(current.value);
        current = current.next;
      } while (current !== this.head);

      console.log(result.join(" <-> "));
    }
  }
}

// Example usage
(() => {
  const Cdll = new CircularDoublyLinkedList();

  Cdll.insertionAtBeginning(1);
  Cdll.insertionAtBeginning(5);
  Cdll.insertionAtBeginning(7);
  Cdll.insertionAtBeginning(8);
  Cdll.insertionAtEnd(6);
  Cdll.insertionAtAnywhere(9, 2);
  Cdll.deleteNode(7);

  console.log("Expected list: 8 <-> 9 <-> 5 <-> 1 <-> 6");
  Cdll.printAll();
})();
