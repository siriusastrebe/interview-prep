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

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    if (!head) {
        return null;
    }

    const visited: ListNode[] = [head];
    let current: ListNode = head;
    let index = 0;

    while (current.next) {
        current = current.next;
        visited.push(current);
        index++;
    }

    const left = visited[index - n] ?? null;
    const right = visited[index - n + 2] ?? null;

    if (left) {
        left.next = right;
    } else {
        return right; // This is the new head
    }

    return head;
};
