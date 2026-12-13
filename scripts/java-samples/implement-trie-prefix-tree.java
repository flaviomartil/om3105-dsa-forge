import java.util.*;

class Trie {

  NavigableSet<String> words = new TreeSet<>();

  public void insert(String s) {
    words.add(s);
  }

  public boolean search(String s) {
    return words.contains(s);
  }

  public boolean startsWith(String p) {
    String word = words.ceiling(p);
    return word != null && word.startsWith(p);
  }
}
