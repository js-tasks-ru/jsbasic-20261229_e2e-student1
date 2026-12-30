function factorial(n) {
  var result = 1;
  if (n == 0) {
    return 1;
  }
  for (var i = 1; i <= n; i++) {
    result *= i;
  }
  console.log(result);
  return result;
}

// факториал циклом
