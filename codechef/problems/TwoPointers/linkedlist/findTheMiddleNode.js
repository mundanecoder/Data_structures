class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  makeCyclic() {
    let current = this.head;
    while (current.next != null) {
      current = current.next;
    }

    current.next = this.head.next.next;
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

  findMidNode() {
    let slow = this.head;
    let fast = this.head;

    while (fast !== null && fast.next !== null) {
      slow = slow.next;
      fast = fast.next.next;
    }

    console.log("findMidNode", slow.value);
  }

  findHappyNumber(value) {
    if (value < 0) return false;

    if (value === 1) return true;

    function findTotalSum(val) {
      let totalsum = 0;
      while (val > 0) {
        let d = val % 10;

        val = Math.floor(val / 10);

        totalsum += d * d;
      }
      return totalsum;
    }

    let slow = value;
    let fast = findTotalSum(value);

    while (slow !== fast && fast !== 1) {
      slow = findTotalSum(slow);
      fast = findTotalSum(findTotalSum(fast));
    }
    fast === 1 ? console.log("true") : console.log("false");
    return fast === 1;
  }

  findCycle() {
    let slow = this.head;
    let fast = this.head.next;

    if (this.head === null) {
      return false;
    }

    while (slow !== fast) {
      if (fast == null || fast.next == null) {
        return false;
      }
      slow = slow.next;
      fast = fast.next.next;
    }

    console.log(slow.value, "value", slow, "node");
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
  const list = new LinkedList();

  // list.insertAtKthPosition(0, 0);
  // list.insertAtKthPosition(1, 1);
  // list.insertAtKthPosition(2, 2);
  // list.insertAtKthPosition(3, 3);
  // list.insertAtKthPosition(4, 4);
  // list.printAll();
  // list.makeCyclic();

  // console.log(list);

  // list.findCycle();

  list.findHappyNumber(344);

  // list.printAll();
  // list.findMidNode();
})();
