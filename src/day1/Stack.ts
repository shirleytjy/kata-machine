// stack is a singly linked list, where elements are added and removed only from the head
// follows LIFO (last in first out) principle, similar to stack of plates where last item added is first one removed

// stack operations are efficient because they involve constant time pointer manipulations (O(1))
// function calls are conceptually similar to stack, with each function call being pushed onto the call stack
// and popped off when the function completes
// memory used for these calls is literally called the "stack"

type Node<T> = {
    value: T,
    prev?: Node<T>, // using prev to help with visualisation since items are pushed and popped from head
}

export default class Stack<T> {
    public length: number;
    private head?: Node<T>;

    constructor() {
        this.head = undefined;
        this.length = 0;
    }

    push(item: T): void {
        const node = {value: item} as Node<T>;
        
        this.length++;
        // point new node's 'next' pointer to the current head, then update head to point to new node
        if (!this.head) { // if this head is undefined
            this.head=node;
            return;
        }
        node.prev = this.head;
        this.head=node;
    }

    pop(): T | undefined {
        this.length = Math.max(0, this.length-1); // so it does not go below 0 if length is 0

        // first save the current head, then update the head to point to the next element, breaking it off from the stack
        // finally, return the removed element (the former head)
        if (this.length === 0) { // or if (!this.head)
            const head = this.head;
            this.head = undefined;
            return head?.value;
        }
        const head = this.head as Node<T>;
        this.head = head.prev;
        
        return head.value;
    }
    
    peek(): T | undefined {
        return this.head?.value;
    }
}