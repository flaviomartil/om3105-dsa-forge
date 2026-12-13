import java.util.*;

class Solution {

  public boolean isPalindrome(String text) {
    String clean = text.replaceAll("[^a-zA-Z0-9]", "").toLowerCase(Locale.ROOT);
    return clean.contentEquals(new StringBuilder(clean).reverse());
  }
}
