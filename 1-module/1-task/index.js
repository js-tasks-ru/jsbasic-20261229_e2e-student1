function factorial(n) {
  let result = 1; // правка постороннего
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
