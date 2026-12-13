import java.util.*;

class Solution {

  public ListNode reverseList(ListNode start) {
    Deque<ListNode> nodes = new ArrayDeque<>();
    for (ListNode p = start; p != null; p = p.next) nodes.push(p);
    ListNode first = nodes.peek();
    while (!nodes.isEmpty()) nodes.pop().next = nodes.peek();
    return first;
  }
}
