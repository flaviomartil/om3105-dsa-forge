import java.util.*;

class Solution {

  public int[] twoSum(int[] data, int sum) {
    for (int end = 1; end < data.length; end++) for (
      int start = 0;
      start < end;
      start++
    ) if (data[start] + data[end] == sum) return new int[] { start, end };
    throw new IllegalArgumentException("pair absent");
  }
}
