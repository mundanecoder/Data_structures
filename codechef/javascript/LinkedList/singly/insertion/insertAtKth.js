class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class KthLinkedList {
  constructor() {
    this.head = null;
  }

  insertAtKthPosition(value, k) {
    const newNode = new Node(value);

    if (this.head === null) {
      this.head = newNode;
      return;
    }

    let current = this.head;

    if (k == 0) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    let i = 1;

    while (i < k) {
      if (current.next === null) break;
      current = current.next;
      i++;
    }

    newNode.next = current.next;
    current.next = newNode;
  }

  /**
   * Reverse a linked list without using 'prev'
   */
  reverseList() {
    if (this.head === null) return;

    let current = this.head;
    let next = null;
    let newHead = null;

    const result = [];

    while (current !== null) {
      next = current.next; // Store next node
      current.next = newHead; // Reverse current node's pointer
      newHead = current; // Move new head to current node
      current = next; // Move to next node
    }

    this.head = newHead; // Update head to new front

    // Collect reversed list values into result array
    current = this.head;
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }

    console.log(result.join(" -> "));
  }

  printAll() {
    console.log("List:");
    let current = this.head;
    if (current === null) {
      console.log("List is empty");
      return;
    }
    while (current !== null) {
      console.log(current.value);
      current = current.next;
    }
  }
}

(function () {
  const list = new KthLinkedList();
  console.log("hello");

  list.insertAtKthPosition(1, 0);
  list.insertAtKthPosition(4, 1);
  list.insertAtKthPosition(2, 2);
  list.insertAtKthPosition(3, 3);
  // list.insertAtKthPosition(9, 2);

  console.log("Original List:");
  list.printAll();

  list.reverseList();

  console.log("Reversed List:");
  list.printAll();
})();
