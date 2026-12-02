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
        let node = head
        let list = null
        while(node){
            const new_list = new ListNode(node.val, list)
            list = new_list
            node = node.next
        }

        return list
    }
}
