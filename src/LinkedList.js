import {Node} from './Node';

class LinkedList {
  constructor() {
    this.headNode = null;
    this.sizeCount = 0;
  }

  // Add a new node to the end of the list
  append(value) {
    const newNode = new Node(value);
    if (!this.headNode) {
      this.headNode = newNode;
    } else {
      let current = this.headNode;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    this.sizeCount++;
  }

  // Add a new node to the start of the list
  prepend(value) {
    const newNode = new Node(value, this.headNode);
    this.headNode = newNode;
    this.sizeCount++;
  }

  // Return the total number of nodes in the list
  size() {
    return this.sizeCount;
  }

  // Return the first node in the list
  head() {
    return this.headNode;
  }

  // Return the last node in the list
  tail() {
    if (!this.headNode) return null;
    let current = this.headNode;
    while (current.next) {
      current = current.next;
    }
    return current;
  }

  // Return the node at a specified index
  at(index) {
    if (index < 0 || index >= this.sizeCount) return null;
    let current = this.headNode;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current;
  }

  // Remove the last element from the list
  pop() {
    if (!this.headNode) return;
    if (this.sizeCount === 1) {
      this.headNode = null;
      this.sizeCount--;
      return;
    }
    let current = this.headNode;
    let previous = null;
    while (current.next) {
      previous = current;
      current = current.next;
    }
    previous.next = null;
    this.sizeCount--;
  }

  // Return true if the passed value is in the list, otherwise false
  contains(value) {
    let current = this.headNode;
    while (current) {
      if (current.value === value) {
        return true;
      }
      current = current.next;
    }
    return false;
  }

  // Return the index of the node containing the value, or null if not found
  findIndex(value) {
    let current = this.headNode;
    let index = 0;
    while (current) {
      if (current.value === value) {
        return index;
      }
      current = current.next;
      index++;
    }
    return null;
  }

  // Represent LinkedList objects as strings (format: ( value ) -> ( value ) -> null)
  toString() {
    let result = "";
    let current = this.headNode;
    while (current) {
      result += `( ${current.value} ) -> `;
      current = current.next;
    }
    result += "null";
    return result;
  }

  // Insert new values at a specific index
  insertAt(index, ...values) {
    if (index < 0 || index > this.sizeCount) {
      console.error("Index out of bounds");
      return;
    }
    if (index === 0) {
      // Handle multiple values insertion at the beginning
      for (const value of values.reverse()) {
        // Reverse to maintain insertion order
        this.prepend(value);
      }
      return;
    }

    let current = this.headNode;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    // Insert each value sequentially
    let nextNode = current.next;
    for (const value of values) {
      const newNode = new Node(value);
      current.next = newNode;
      current = newNode; // Move current to the newly inserted node
      this.sizeCount++;
    }
    current.next = nextNode;
  }

  // Remove the node at the specified index
  removeAt(index) {
    if (index < 0 || index >= this.sizeCount) {
      console.error("Index out of bounds");
      return;
    }

    if (index === 0) {
      this.headNode = this.headNode.next;
      this.sizeCount--;
      return;
    }

    let current = this.headNode;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    current.next = current.next.next;
    this.sizeCount--;
  }
}

export {LinkedList};
