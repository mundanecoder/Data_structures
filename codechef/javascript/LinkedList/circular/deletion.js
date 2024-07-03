class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class CircularLinked {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertion(value) {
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

  deleteNode(value) {
    if (this.head == this.tail && this.head.value == value) {
      this.head = null;
      this.tail = null;
      return;
    } else {
      let current = this.head;
      if (this.head.value == value) {
        this.head = this.head.next;
        this.tail.next = this.tail;
        return;
      }

      while (current) {
        console.log(current, "dd");
        if (current.next.value === value) {
          current.next = current.next.next;
          break;
        }

        current = current.next;
      }
    }
  }

  printAll() {
    if (this.head === null) {
      return;
    }
    let current = this.head;
    while (current) {
      console.log(current.value);
      current = current.next;
      if (current === this.head) break;
    }
  }
}

(function () {
  const clist = new CircularLinked();
  clist.insertion(5);
  clist.insertion(8);
  clist.insertion(9);
  clist.insertion(11);

  clist.deleteNode(9);

  clist.printAll();
})();
