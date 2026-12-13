import java.util.*;

class Solution {

  public int numIslands(char[][] map) {
    int groups = 0;
    for (int r = 0; r < map.length; r++) for (
      int c = 0;
      c < map[r].length;
      c++
    ) {
      if (map[r][c] != '1') continue;
      groups++;
      ArrayDeque<int[]> pending = new ArrayDeque<>();
      pending.add(new int[] { r, c });
      while (!pending.isEmpty()) {
        int[] cell = pending.pop();
        int i = cell[0],
          j = cell[1];
        if (
          i < 0 ||
          j < 0 ||
          i >= map.length ||
          j >= map[i].length ||
          map[i][j] != '1'
        ) continue;
        map[i][j] = '0';
        for (int step : new int[] { -1, 1 }) {
          pending.add(new int[] { i + step, j });
          pending.add(new int[] { i, j + step });
        }
      }
    }
    return groups;
  }
}
