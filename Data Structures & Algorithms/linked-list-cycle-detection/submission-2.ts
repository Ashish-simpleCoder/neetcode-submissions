/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        const visited_node = new Set();
        let hasCycle = false;

        let node = head;
        while (node) {
            // cycle detected
            if (visited_node.has(node)) {
                return true;
            }
            visited_node.add(node);
            node = node.next;
        }

        // if reached to end, means cycle not detected
        return hasCycle;
    }
}
