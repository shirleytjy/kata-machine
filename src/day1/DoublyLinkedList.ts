// you have a node that contains a value and a reference to another value or to another node -- node<T>, val: T, next?:Node<T>, prev?:Node<T>
// comes with additional property of previous node (bi-directional arrows in the linked list, able to walk back and forth)

// insertion in a doubly linked list involves breaking and resetting four links (pointers):
// ie A->B->C->D; E is new, replacing C
// 1. set previous node's next to the new node (B.next=E)
// 2. set new node's prev to the to the prev node (E.prev=B)
// 3. set new node's next to the next node (E.next=D)
// 4. set next node's prev to the new node (D.prev=E)
// since these are just pointer assignments, insertion at known position is O(1)
// however, if you need to find the position first by traversing from the head, that traversal would be O(n)

type Node<T> = {
    value: T,
    prev?: Node<T>,
    next?: Node<T>
}

export default class DoublyLinkedList<T> {
    public length: number;
    private head?: Node<T>;

    constructor() {
        this.length = 0;
    }

    prepend(item: T): void {

    }
    
    insertAt(item: T, idx: number): void {

    }
    
    append(item: T): void {

    }
    
    remove(item: T): T | undefined {

    }
    
    get(idx: number): T | undefined {
        let curr = this.head;
        for (let i=0; i<idx && curr; ++i) {
            curr = curr.next;
        }
        return curr?.value;
    }

    removeAt(idx: number): T | undefined {

    }
}