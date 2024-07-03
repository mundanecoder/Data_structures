/** This is a description of the delete node function for . */
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class CircularDoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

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

  deleteNode(value) {
    if (this.head === null) {
      return -1;
    } else {
      let current = this.head;
      while (current) {
        if (current.next.value === value) break;
        current = current.next;
      }

      current.next = current.next.next;
      current.next.prev = current;
    }
  }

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
      this.tail = newNode;
      this.head.prev = this.tail;
    }
  }

  printAll() {
    if (this.head === null) {
      return -1;
    } else {
      let current = this.head;
      const result = [];

      while (current) {
        // console.table(current);
        result.push(current.value);

        current = current.next;
        if (current === this.head) break;
      }
      console.log(result.join(" <-> "));
    }
  }
}

(() => {
  const Cdll = new CircularDoublyLinkedList();

  Cdll.insertionAtBeginning(1);
  Cdll.insertionAtBeginning(5);
  Cdll.insertionAtBeginning(7);
  Cdll.insertionAtBeginning(8);
  Cdll.insertionAtEnd(6);
  Cdll.insertionAtAnywhere(9, 2);
  Cdll.deleteNode(7);

  console.log("8 <-> 7 <-> 9 <-> 5 <-> 1 <-> 6");
  Cdll.printAll();
})();
