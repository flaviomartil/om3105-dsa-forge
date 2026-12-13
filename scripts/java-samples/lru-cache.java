import java.util.*;

class LRUCache {

  Map<Integer, Integer> data = new HashMap<>();
  Deque<Integer> age = new ArrayDeque<>();
  int limit;

  public LRUCache(int size) {
    limit = size;
  }

  public int get(int k) {
    if (!data.containsKey(k)) return -1;
    age.removeFirstOccurrence(k);
    age.addLast(k);
    return data.get(k);
  }

  public void put(int k, int v) {
    data.put(k, v);
    get(k);
    if (age.size() > limit) data.remove(age.removeFirst());
  }
}
