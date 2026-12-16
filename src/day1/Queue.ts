// queue is a FIFO (first in first out) structure where elements are inserted at tail and removed from head of list (similar to waiting in line)
// singly linked list used to implement a queue

// two main pointer updates when inserting element into a queue:
// 1. point current tail to new element
// 2. update tail to point to new element

// imagine a queue A->B->C->D
// to add to the back of the queue (push) ie add E: this.tail.next=E, this.tail=E (update tail to point at new node) --> O(1)
// queue moves forward so head "leaves" (popping from queue): head=head.next, head=null --> O(1)

// next property is usually optional in a queue node 
// to allow flexibility in data structure, preventing infinite memory creation and accomodating varying number of elements in the queue

// opposite of queue is stack

type Node<T> = {
    value:T,
    next?:Node<T>,
}

export default class Queue<T> {
    public length: number;
    private head?: Node<T>;
    private tail?: Node<T>;

    constructor() {
        this.head = this.tail = undefined;
        this.length = 0;
    }

    enqueue(item: T): void {
        // add/push to queue
        const node = {value:item} as Node<T>;
        this.length++; // bookkeeping - ensuring that length increment of the queue is properly accounted for

        if (!this.tail) { // or basically if (this.length===1)
            this.tail = this.head = node; // if queue is empty, first element becomes both the head and the tail of the queue
            return;
        }

        this.tail.next = node; // add
        this.tail = node; // point tail to newly added node
    }

    deque(): T | undefined {
        // remove/pop from queue
        if (!this.head) { // or basically if (this.length===0)
            return undefined;
        }

        this.length--;

        const head = this.head; // save head
        this.head = this.head.next; // update head

        return head.value;
    }

    peek(): T | undefined { 
        // view first element without popping it off --> head.value
        return this.head?.value;
    }
}