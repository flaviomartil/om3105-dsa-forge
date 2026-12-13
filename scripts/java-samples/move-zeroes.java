import java.util.*;

class Solution {

  public void moveZeroes(int[] line) {
    int[] kept = Arrays.stream(line)
      .filter(v -> v != 0)
      .toArray();
    System.arraycopy(kept, 0, line, 0, kept.length);
    Arrays.fill(line, kept.length, line.length, 0);
  }
}
