/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
    const heads: Array<ListNode | null> = [...lists];
    let newList: ListNode | null = null;
    let newHead: ListNode | null = null;
    while (heads.find(h => h !== null)) {
        const values = heads.map(h => h !== null ? h.val : Infinity);
        const smallest = Math.min(...values);
        const index = heads.findIndex(h => h !== null && h.val === smallest);

        if (newList === null) {
            newList = { val: heads[index].val, next: null }
            newHead = newList;
        } else {
            newHead.next = { val: heads[index].val, next: null }
            newHead = newHead.next;
        }
        heads[index] = heads[index].next;
    }

    return newList;
};
