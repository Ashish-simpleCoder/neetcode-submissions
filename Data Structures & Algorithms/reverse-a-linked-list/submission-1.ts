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
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        let list = null;

        while (head) {
            const tmpList = new ListNode(head.val);
            tmpList.next = list;
            list = tmpList;
            head = head.next;
        }

        return list;
    }
}
