import java.util.*;

class MedianFinder {

  List<Integer> values = new ArrayList<>();

  public void addNum(int x) {
    int at = Collections.binarySearch(values, x);
    values.add(at < 0 ? ~at : at, x);
  }

  public double findMedian() {
    int n = values.size();
    return values.get(n / 2) * 0.5 + values.get((n - 1) / 2) * 0.5;
  }
}
