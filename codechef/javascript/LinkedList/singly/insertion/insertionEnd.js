class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Linkedlist {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  optimisedInsertAtEnd(value) {
    const newNode = new Node(value);

    // this.tail = newNode;

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    this.tail.next = newNode;

    this.tail = newNode;
  }

  insertAtEnd(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      // newNode.next = this.head;
      this.head = newNode;
      return;
    } else {
      let current = this.head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = newNode;

      // console.log("insertAtEnd", current);
    }
  }

  printAll() {
    if (this.head === null) {
      return -1;
    }

    while (this.head !== null) {
      console.log(this.head.value);
      this.head = this.head.next;
    }
  }
}

let array = [
  19805, 32238, 10780, 14943, 8158, 28283, 32649, 10015, 27597, 18524, 23574,
  26919, 23532, 7585, 4774,
];
(function () {
  const list = new Linkedlist();
  const readline = require("readline");

  array.forEach(function (item) {
    list.insertAtEnd(item);
  });

  // list.insertAtEnd(4);
  // list.insertAtEnd(array);

  list.optimisedInsertAtEnd(588);

  // list.insertAtEnd(10780);

  list.printAll();
})();
