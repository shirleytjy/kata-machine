// linked list is a node-based data structure where each node contains a value and a reference (pointer) to the next node
// you have a node that contains a value and a reference to another value or to another node -- node<T>, val: T, next?:Node<T>
// linked list has no index

// linked list allow dynamic insertion and deletion at a given position with constant time complexity O(1) (once you have access to that node)
// however, accessing a node at a specific position requires traversing the list, which takes O(n) time

// in a singly linked list, each node points only forward to the next node! so traversion of list is in ONE DIRECTION
// (if lose reference to prev node, you cannot access it again)

// linked list use heap-allocated objects - nodes are stored in memory locations that are typically more expensive than stack memory
// each node is a separate object containing a value and references to other nodes

export default class SinglyLinkedList<T> {
    public length: number;

    

    constructor() {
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

}
    removeAt(idx: number): T | undefined {

}
}