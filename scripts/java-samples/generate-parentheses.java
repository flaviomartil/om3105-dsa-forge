import java.util.*;

class Solution {

  public List<String> generateParenthesis(int n) {
    List<String> options = new ArrayList<>();
    if (n == 0) options.add("");
    for (int inside = 0; inside < n; inside++) {
      for (String first : generateParenthesis(inside))
        for (String rest : generateParenthesis(n - inside - 1))
          options.add("(" + first + ")" + rest);
    }
    return options;
  }
}
