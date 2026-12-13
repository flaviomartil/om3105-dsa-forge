import java.util.*;

class Solution {

  public TreeNode invertTree(TreeNode t) {
    if (t == null) return t;
    List<TreeNode> nodes = new ArrayList<>();
    nodes.add(t);
    for (int i = 0; i < nodes.size(); i++) {
      TreeNode node = nodes.get(i),
        old = node.left;
      node.left = node.right;
      node.right = old;
      if (node.left != null) nodes.add(node.left);
      if (node.right != null) nodes.add(node.right);
    }
    return t;
  }
}
