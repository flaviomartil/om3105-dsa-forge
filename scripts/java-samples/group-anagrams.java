import java.util.*;

class Solution {

  public List<List<String>> groupAnagrams(String[] words) {
    Map<String, List<String>> result = new TreeMap<>();
    for (String word : words) {
      int[] hits = new int[26];
      for (char ch : word.toCharArray()) hits[ch - 'a']++;
      result
        .computeIfAbsent(Arrays.toString(hits), k -> new ArrayList<>())
        .add(word);
    }
    return new ArrayList<>(result.values());
  }
}
