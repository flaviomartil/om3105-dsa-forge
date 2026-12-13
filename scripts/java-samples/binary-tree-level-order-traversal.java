import java.util.*;

class Solution {

  public List<List<Integer>> levelOrder(TreeNode t) {
    List<List<Integer>> rows = new ArrayList<>();
    collect(t, 0, rows);
    return rows;
  }

  void collect(TreeNode t, int depth, List<List<Integer>> rows) {
    if (t == null) return;
    if (rows.size() == depth) rows.add(new ArrayList<>());
    rows.get(depth).add(t.val);
    collect(t.left, depth + 1, rows);
    collect(t.right, depth + 1, rows);
  }
}
