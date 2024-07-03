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

  deleteNode(value) {
    if (this.head == null) {
      return -1;
    } else {
      let current = this.head;

      while (current) {
        if (current.next.value == value) break;
        current = current.next;
      }
      current.next = current.next.next;
    }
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
  printAll() {
    if (this.head === null) {
      return -1;
    } else {
      let current = this.head;

      while (current) {
        current = current.next;
        console.log(current.value);
        if (current == this.head) break;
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
  CSlist.insertionAtBeginning(15);

  CSlist.deleteNode(7);

  CSlist.printAll();
})();
