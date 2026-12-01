import { describe, expect, it } from "vitest";
import type { LinkedListNode } from "./linkedList.mjs";
import { LinkedList } from "./linkedList.mjs";

describe("LinkedList", () => {
  describe("constructor", () => {
    it("given an array of elements, creates a doubly linked list", () => {
      const initialElements = [1, 2, 3];
      const list = new LinkedList(initialElements);

      let currentNode = list.head;
      let previousNode: LinkedListNode<number> | null = null;
      let i = 0;

      while (currentNode.next !== null) {
        expect(currentNode.value).toStrictEqual(initialElements[i]);
        expect(currentNode.previous).toStrictEqual(previousNode);
        previousNode = currentNode;
        currentNode = currentNode.next;
        i++;
      }

      expect(i).toStrictEqual(initialElements.length - 1);
    });

    it("given an empty array, throws an error", () => {
      expect(() => new LinkedList([])).toThrow(
        "Cannot create a LinkedList with an empty array",
      );
    });
  });

  describe("getters", () => {
    describe("head", () => {
      it("returns the first node in the linked list", () => {
        const initialElements = [1, 2, 3];
        const list = new LinkedList(initialElements);

        expect(list.head.value).toStrictEqual(1);
      });
    });

    describe("length", () => {
      it("returns the number of entries in the linked list", () => {
        const initialElements = [1, 2, 3];
        const list = new LinkedList(initialElements);

        expect(list.length).toStrictEqual(initialElements.length);
      });
    });

    describe("tail", () => {
      it("returns the final node in the linked list", () => {
        const initialElements = [1, 2, 3];
        const list = new LinkedList(initialElements);

        expect(list.tail.value).toStrictEqual(
          initialElements[initialElements.length - 1],
        );
      });
    });
  });

  describe("methods", () => {
    describe("append", () => {
      it("given a value, appends to the end of the list", () => {
        const initialElements = [1, 2];
        const list = new LinkedList(initialElements);

        expect(list.tail.value).toStrictEqual(2);

        list.append(3);

        expect(list.tail.value).toStrictEqual(3);
        expect(list.tail.previous?.value).toStrictEqual(2);
      });

      it("correctly updates the references in both directions", () => {
        const initialElements = [1, 2];
        const list = new LinkedList(initialElements);

        list.append(3);

        const expectedNodeValues = [1, 2, 3];

        const nodes = list.nodes();
        let previousNode: LinkedListNode<number> | null = null;

        for (let i = 0; i < nodes.length; i++) {
          const currentNode = nodes[i];
          const nextNode = nodes[i + 1] ?? null;
          expect(currentNode.value).toStrictEqual(expectedNodeValues[i]);
          expect(currentNode.previous).toStrictEqual(previousNode);
          expect(currentNode.next).toStrictEqual(nextNode);
          previousNode = currentNode;
        }
      });
    });

    describe("delete", () => {
      describe("given the head", () => {
        it("correctly updates the references in both directions", () => {
          const initialElements = [9, 1, 2, 3];
          const list = new LinkedList(initialElements);

          list.delete(list.head);

          const expectedNodeValues = [1, 2, 3];

          const nodes = list.nodes();
          let previousNode: LinkedListNode<number> | null = null;

          for (let i = 0; i < nodes.length; i++) {
            const currentNode = nodes[i];
            const nextNode = nodes[i + 1] ?? null;
            expect(currentNode.value).toStrictEqual(expectedNodeValues[i]);
            expect(currentNode.previous).toStrictEqual(previousNode);
            expect(currentNode.next).toStrictEqual(nextNode);
            previousNode = currentNode;
          }
        });
      });

      describe("given a non-head node", () => {
        it("correctly updates the references in both directions", () => {
          const initialElements = [1, 9, 2, 3];
          const list = new LinkedList(initialElements);

          const nodeToDelete = list.head.next;
          // nodeToDelete should always be a LinkedListNode.
          if (nodeToDelete === null) {
            throw new Error("nodeToDelete is null, test is set up incorrectly");
          }

          list.delete(nodeToDelete);

          const expectedNodeValues = [1, 2, 3];

          const nodes = list.nodes();
          let previousNode: LinkedListNode<number> | null = null;

          for (let i = 0; i < nodes.length; i++) {
            const currentNode = nodes[i];
            const nextNode = nodes[i + 1] ?? null;
            expect(currentNode.value).toStrictEqual(expectedNodeValues[i]);
            expect(currentNode.previous).toStrictEqual(previousNode);
            expect(currentNode.next).toStrictEqual(nextNode);
            previousNode = currentNode;
          }
        });
      });

      it("throws an error if there is only one node left", () => {
        const list = new LinkedList([1]);

        expect(() => list.delete(list.head)).toThrow(
          "Cannot delete last node in a LinkedList",
        );
      });
    });

    describe("get", () => {
      it("given a value that exists in the list, returns the first node that contains it", () => {
        const initialElements = [3, 2, 9, 2];
        const list = new LinkedList(initialElements);

        expect(list.get(9)).toBeDefined();
      });

      it("given a value that does not exit in the list, returns null", () => {
        const initialElements = [3, 2, 9, 2];
        const list = new LinkedList(initialElements);

        expect(list.get(12)).toBeNull();
      });
    });

    describe("has", () => {
      it("given a value that exists in the list, returns true", () => {
        const initialElements = [1, 2, 3];
        const list = new LinkedList(initialElements);

        expect(list.has(3)).toStrictEqual(true);
      });

      it("given a value that does not exist in the list, returns false", () => {
        const initialElements = [1, 2, 3];
        const list = new LinkedList(initialElements);

        expect(list.has(9)).toStrictEqual(false);
      });
    });

    describe("insert", () => {
      it("given a value and a target node, inserts a new node after the target node", () => {
        const initialElements = [1, 3];
        const list = new LinkedList(initialElements);

        list.insert(2, list.head);

        expect(list.values()).toStrictEqual([1, 2, 3]);
      });

      it("correctly updates the references in both directions", () => {
        const initialElements = [1, 3];
        const list = new LinkedList(initialElements);

        list.insert(2, list.head);

        const expectedNodeValues = [1, 2, 3];

        const nodes = list.nodes();
        let previousNode: LinkedListNode<number> | null = null;

        for (let i = 0; i < nodes.length; i++) {
          const currentNode = nodes[i];
          const nextNode = nodes[i + 1] ?? null;
          expect(currentNode.value).toStrictEqual(expectedNodeValues[i]);
          expect(currentNode.previous).toStrictEqual(previousNode);
          expect(currentNode.next).toStrictEqual(nextNode);
          previousNode = currentNode;
        }
      });
    });

    describe("nodes", () => {
      it("returns all LinkedListNodes in the list", () => {
        const initialElements = [1, 2, 3];
        const list = new LinkedList(initialElements);

        const nodes = list.nodes();
        let previousNode: LinkedListNode<number> | null = null;

        for (let i = 0; i < nodes.length; i++) {
          const currentNode = nodes[i];
          const nextNode = nodes[i + 1] ?? null;
          expect(currentNode.value).toStrictEqual(initialElements[i]);
          expect(currentNode.previous).toStrictEqual(previousNode);
          expect(currentNode.next).toStrictEqual(nextNode);
          previousNode = currentNode;
        }
      });
    });

    describe("prepend", () => {
      it("given a value, creates a new head node and sets head.next to the previous head", () => {
        const initialElements = [2, 3];
        const list = new LinkedList(initialElements);

        list.prepend(1);

        expect(list.values()).toStrictEqual([1, 2, 3]);
      });

      it("correctly updates the references in both directions", () => {
        const initialElements = [2, 3];
        const list = new LinkedList(initialElements);

        list.prepend(1);

        const expectedNodeValues = [1, 2, 3];

        const nodes = list.nodes();
        let previousNode: LinkedListNode<number> | null = null;

        for (let i = 0; i < nodes.length; i++) {
          const currentNode = nodes[i];
          const nextNode = nodes[i + 1] ?? null;
          expect(currentNode.value).toStrictEqual(expectedNodeValues[i]);
          expect(currentNode.previous).toStrictEqual(previousNode);
          expect(currentNode.next).toStrictEqual(nextNode);
          previousNode = currentNode;
        }
      });
    });

    describe("values", () => {
      it("returns the values of all nodes in the list order", () => {
        const initialElements = [3, 2, 9, 2];
        const list = new LinkedList(initialElements);

        expect(list.values()).toStrictEqual(initialElements);
      });
    });
  });
});
