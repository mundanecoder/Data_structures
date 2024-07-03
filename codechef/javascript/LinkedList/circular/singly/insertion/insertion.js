class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class CircularSinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertionAtBeginning(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.next = this.head;
      this.head = newNode;
    }
  }

  insertionAtEnd(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.tail.next;
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  insertionAtAnywhere(value, pos) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = null;
      this.tail = null;
    } else {
      let i = 0;
      let current = this.head;

      while (i < pos) {
        current = current.next;
        console.log(i + ": current " + current);
        i++;
      }

      newNode.next = current.next.next;
      current.next = newNode;
    }
  }

  printAllOld() {
    if (this.head === null) {
      return;
    } else {
      let current = this.head;
      while (current) {
        console.log(current.value);
        current = current.next;
        if (current === this.head) break;
      }
    }
  }

  printAll() {
    if (this.head == null) {
      return -1;
    } else {
      let current = this.head;

      while (current) {
        console.log(current.value);
        current = current.next;
        if (current === this.head) break;
      }
    }
  }
}
(function () {
  const CSlist = new CircularSinglyLinkedList();

  CSlist.insertionAtBeginning(5);
  CSlist.insertionAtBeginning(6);
  CSlist.insertionAtBeginning(7);
  CSlist.insertionAtBeginning(9);
  CSlist.insertionAtEnd(13);
  CSlist.insertionAtBeginning(15);
  CSlist.insertionAtAnywhere(16, 2);

  CSlist.printAll();
})();
