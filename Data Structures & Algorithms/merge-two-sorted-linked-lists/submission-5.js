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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let temp = new ListNode();
        let dummy;
        while(list1 && list2) {
            if(list1.val <= list2.val) {
                temp.next = list1;
                list1 = list1.next;
            }
            else {
                temp.next = list2;
                list2 = list2.next;
            }
            temp = temp.next;
            if(!dummy) dummy = temp;
        }
        if(list1) {
            temp.next = list1;
        }
        if(list2) {
            temp.next = list2;
        }
        return dummy || temp.next;
    }
}
