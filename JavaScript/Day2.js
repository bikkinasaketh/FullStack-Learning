Comparisons & Conditions:
// 1. Check if numbers are not equal
function areNotEqual(a, b) {
  if (a !== b) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 2. Greater than 70
function isGreaterThan70(n) {
  if (n > 70) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 3. Greatest among two numbers
function greatestAmongTwo(a, b) {
  if (a > b) {
    console.log(a);
  } else if (b > a) {
    console.log(b);
  } else {
    console.log(a);
  }
}

// 4. Equal to
function isEqualTo(a, b) {
  if (a == b) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 5. Check if two numbers are equal
function checkTwoNumbersEqual(a, b) {
  if (a === b) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 6. Less than or equal to 100
function lessOrEqual100(n) {
  if (n <= 100) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 7. Check if both numbers are positive
function bothNumbersPositive(a, b) {
  if (a > 0) {
    if (b > 0) {
      console.log(true);
    } else {
      console.log(false);
    }
  } else {
    console.log(false);
  }
}

// 8. Check if number is greater than 5
function greaterThan5(n) {
  if (n > 5) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 9. Check if number is not positive
function notPositive(n) {
  if (n <= 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 10. Check positive numbers (at least one > 5)
function atLeastOneGreaterThan5(a, b) {
  if (a > 5) {
    console.log(true);
  } else if (b > 5) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 11. Check if two numbers are not equal
function twoNumbersNotEqual(a, b) {
  if (a !== b) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 12. Check Adult or Minor
function checkAdultOrMinor(age) {
  if (age >= 18) {
    console.log("Adult");
  } else {
    console.log("Minor");
  }
}

// 13. Check Even or Odd
function checkEvenOrOdd(n) {
  if (n % 2 === 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}

// 14. Check Positive or Negative
function checkPositiveOrNegative(n) {
  if (n >= 0) {
    console.log("Positive");
  } else {
    console.log("Negative");
  }
}

// 15. Check Pass or Fail
function checkPassOrFail(marks, passMarks = 35) {
  if (marks >= passMarks) {
    console.log("Pass");
  } else {
    console.log("Fail");
  }
}

// 16. Find Greater Number
function findGreaterNumber(a, b) {
  if (a > b) {
    console.log(a);
  } else {
    console.log(b);
  }
}

// 17. Check Free Shipping Eligibility
function checkFreeShipping(amount) {
  if (amount > 0) {
    if (amount >= 500) {
      console.log("Free Shipping");
    } else {
      console.log("Shipping Charges Apply");
    }
  } else {
    console.log("Invalid Amount");
  }
}

// 18. Greatest among three numbers
function greatestAmongThree(a, b, c) {
  if (a >= b && a >= c) {
    console.log(a);
  } else if (b >= a && b >= c) {
    console.log(b);
  } else {
    console.log(c);
  }
}

// 19. Check divisibility by 10 or 5
function divisibleBy10Or5(n) {
  if (n % 10 === 0) {
    console.log(true);
  } else if (n % 5 === 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 20. Grade Calculator
function gradeCalculator(score) {
  if (score >= 90) {
    console.log("A");
  } else if (score >= 80) {
    console.log("B");
  } else if (score >= 70) {
    console.log("C");
  } else if (score >= 60) {
    console.log("D");
  } else {
    console.log("F");
  }
}

// 21. Day of the Week
function dayOfTheWeek(day) {
  if (day === 1) {
    console.log("Monday");
  } else if (day === 2) {
    console.log("Tuesday");
  } else if (day === 3) {
    console.log("Wednesday");
  } else if (day === 4) {
    console.log("Thursday");
  } else if (day === 5) {
    console.log("Friday");
  } else if (day === 6) {
    console.log("Saturday");
  } else if (day === 7) {
    console.log("Sunday");
  } else {
    console.log("Invalid Day");
  }
}

// 22. Speed Check
function speedCheck(speed) {
  if (speed > 60) {
    console.log("Overspeeding");
  } else {
    console.log("Normal");
  }
}

// 23. Find Smaller Number
function findSmallerNumber(a, b) {
  if (a < b) {
    console.log(a);
  } else {
    console.log(b);
  }
}
