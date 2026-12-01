export class LinkedListNode<T> {
  value: T;
  // Doubly linked so the list can be traversed forwards and backwards.
  previous: LinkedListNode<T> | null;
  next: LinkedListNode<T> | null;

  constructor(
    value: T,
    previous: LinkedListNode<T> | null = null,
    next: LinkedListNode<T> | null = null,
  ) {
    this.value = value;
    this.previous = previous;
    this.next = next;
  }
}

export class LinkedList<T> {
  #head: LinkedListNode<T>;

  constructor(initialElements: T[]) {
    this.#head = this.#createInitialNodes(initialElements);
  }

  get head(): LinkedListNode<T> {
    return this.#head;
  }

  get length(): number {
    return this.values().length;
  }

  get tail() {
    let currentNode = this.#head;
    while (currentNode.next !== null) {
      currentNode = currentNode.next;
    }
    return currentNode;
  }

  #createInitialNodes(initialElements: T[]): LinkedListNode<T> {
    // What if we are given an empty array?
    if (initialElements.length === 0) {
      throw new Error("Cannot create a LinkedList with an empty array");
    }

    const head = new LinkedListNode(initialElements[0]);
    let lastNode: LinkedListNode<T> = head;
    for (let i = 1; i < initialElements.length; i++) {
      const nextNode = new LinkedListNode(initialElements[i]);
      lastNode.next = nextNode;
      nextNode.previous = lastNode;
      lastNode = nextNode;
    }
    return head;
  }

  append(value: T) {
    const t = this.tail;
    const newNode = new LinkedListNode(value, t);
    t.next = newNode;
  }

  delete(node: LinkedListNode<T>): void {
    if (node === this.#head) {
      if (node.next !== null) {
        this.#head = node.next;
        node.next.previous = null;
      } else {
        throw new Error("Cannot delete last node in a LinkedList");
      }
    } else {
      if (node.previous) node.previous.next = node.next;
      if (node.next) node.next.previous = node.previous;
    }
  }

  get(value: T): LinkedListNode<T> | null {
    let currentNode: LinkedListNode<T> | null = this.#head;

    do {
      if (currentNode.value === value) {
        return currentNode;
      }
      currentNode = currentNode.next;
    } while (currentNode !== null);

    return null;
  }

  has(value: T): boolean {
    return this.get(value) !== null;
  }

  insert(value: T, insertAfterNode: LinkedListNode<T>): void {
    const newNode = new LinkedListNode(
      value,
      insertAfterNode,
      insertAfterNode.next,
    );

    if (insertAfterNode.next !== null) {
      insertAfterNode.next.previous = newNode;
    }
    insertAfterNode.next = newNode;
  }

  nodes(): LinkedListNode<T>[] {
    const nodes: LinkedListNode<T>[] = [];
    let currentNode: LinkedListNode<T> | null = this.#head;

    while (currentNode !== null) {
      nodes.push(currentNode);
      currentNode = currentNode.next;
    }

    return nodes;
  }

  prepend(value: T) {
    const oldHead = this.#head;
    const newHead = new LinkedListNode(value, null, oldHead);
    oldHead.previous = newHead;
    this.#head = newHead;
  }

  values(): T[] {
    const arr: T[] = [];
    let currentNode: LinkedListNode<T> | null = this.#head;

    do {
      arr.push(currentNode.value);
      currentNode = currentNode.next;
    } while (currentNode !== null);

    return arr;
  }
}
