class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertAtEnd(value) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }
  }

  printAll() {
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
}

(function () {
  const Clist = new CircularLinkedList();

  Clist.insertAtEnd(5);
  Clist.insertAtEnd(6);
  Clist.insertAtEnd(7);
  Clist.insertAtEnd(9);

  Clist.printAll();
})();
