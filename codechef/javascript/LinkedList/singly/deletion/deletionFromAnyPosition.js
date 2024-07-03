class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor(value) {
    this.head = null;
    this.tail = null;
  }

  insertInlist(value, k) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    let current = this.head;
    this.tail = current.next;

    // if (k === 0) {
    //   newNode.next = current.next;
    //   this.head = newNode;
    //   return;
    // }
    // if (k !== undefined) {
    //   let i = 1;

    //   while (i < k) {
    //     if (current.next === null) break;
    //     current = current.next;
    //     i++;
    //   }
    //   current.next = newNode;

    //   return;
    // }

    while (current.next !== null) {
      current = current.next;
    }
    newNode.next = current.next;
    current.next = newNode;
  }

  printAll() {
    let current = this.head;
    if (current === null) {
      return;
    }

    while (current !== null) {
      console.log(current.value);
      current = current.next;
    }
  }

  deleteFromAny(value) {
    let current = this.head;
    if (current.value === value) {
      current = current.next;
      return;
    }

    while (current.next !== null) {
      if (current.next.value === value) {
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }
}

(function () {
  const list = new LinkedList();

  list.insertInlist(5);
  list.insertInlist(10);
  list.insertInlist(11);
  list.insertInlist(12);

  list.insertInlist(7);
  list.insertInlist(99);

  // list.insertInlist(9, 2);

  list.deleteFromAny(11);
  list.printAll();
})();
