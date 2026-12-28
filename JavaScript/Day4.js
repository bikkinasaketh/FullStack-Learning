Loops, Patterns & String Checks (35–41)
// 35. Book Page Navigator
function bookPageNavigator(currentPage, totalPages, action) {
  if (action === "next") {
    if (currentPage < totalPages) {
      console.log(currentPage + 1);
    } else {
      console.log(totalPages);
    }
  } else if (action === "prev") {
    if (currentPage > 1) {
      console.log(currentPage - 1);
    } else {
      console.log(1);
    }
  } else {
    console.log(currentPage);
  }
}

// 36. Square Star Pattern
function squareStarPattern(n) {
  let row = 0;
  while (row < n) {
    let line = "";
    let col = 0;
    while (col < n) {
      line += "*";
      col++;
    }
    console.log(line);
    row++;
  }
}

// 37. Countdown Timer
function countdownTimer(start) {
  let current = start;
  while (current >= 0) {
    console.log(current);
    current--;
  }
}

// 38. Even Numbers Printer
function evenNumbersPrinter(limit) {
  let num = 2;
  while (num <= limit) {
    if (num % 2 === 0) {
      console.log(num);
    }
    num += 2;
  }
}

// 39. Multiplication Table Generator
function multiplicationTableGenerator(n, upto = 10) {
  let i = 1;
  while (i <= upto) {
    console.log(`${n} x ${i} = ${n * i}`);
    i++;
  }
}

// 40. Binary Counter
function binaryCounter(n) {
  let i = 0;
  while (i < n) {
    console.log(i.toString(2));
    i++;
  }
}

// 41. Count Vowels (bonus `while` + `if/else if` version of your earlier problem)
function countVowelsWhile(str) {
  let i = 0;
  let count = 0;
  while (i < str.length) {
    const ch = str[i].toLowerCase();
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      count++;
    }
    i++;
  }
  console.log(count);
}
