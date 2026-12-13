import java.util.*;

class Solution {

  public ListNode mergeKLists(ListNode[] chains) {
    List<Integer> keys = new ArrayList<>();
    for (ListNode p : chains) for (; p != null; p = p.next) keys.add(p.val);
    keys.sort(Collections.reverseOrder());
    ListNode first = null;
    for (int v : keys) {
      ListNode p = new ListNode(v);
      p.next = first;
      first = p;
    }
    return first;
  }
}
