// insertion at the beginning of the linked list

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  insertFront(value) {
    const newNode = new Node(value);

    newNode.next = this.head;
    this.head = newNode;
  }
  printList() {
    let current = this.head;
    while (current !== null) {
      console.log(current.value);
      current = current.next;
    }
  }

  getHeadValue() {
    if (this.head == null) {
      return -1;
    } else {
      return this.head.value;
    }
  }
}

(function () {
  const list = new LinkedList();

  list.insertFront(3);
  list.insertFront(2);
  list.insertFront(1);

  list.insertFront(4);
  console.log("head is", list.getHeadValue(), list.printList());
})();
