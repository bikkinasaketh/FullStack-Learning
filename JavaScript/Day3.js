Working with Strings (24–34)
// 24. Length of String
function lengthOfString(str) {
  console.log(str.length);
}

// 25. First Character of String
function firstCharacterOfString(str) {
  if (str.length > 0) {
    console.log(str[0]);
  } else {
    console.log("");
  }
}

// 26. Concatenate Two Strings
function concatenateTwoStrings(a, b) {
  console.log(a + b);
}

// 27. Template Literals Introduction
function templateLiteralsIntro(name, role) {
  console.log(`Hello ${name}, welcome to ${role}!`);
}

// 28. Last Character of String
function lastCharacterOfString(str) {
  if (str.length > 0) {
    console.log(str[str.length - 1]);
  } else {
    console.log("");
  }
}

// 29. Convert to Uppercase
function convertToUppercase(str) {
  console.log(str.toUpperCase());
}

// 30. Convert to Lowercase
function convertToLowercase(str) {
  console.log(str.toLowerCase());
}

// 31. Check Secure URL
function checkSecureUrl(url) {
  if (url.startsWith("https://")) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 32. Check Gmail ID
function checkGmailId(email) {
  const normalized = email.trim().toLowerCase();
  if (normalized.endsWith("@gmail.com")) {
    console.log(true);
  } else {
    console.log(false);
  }
}

// 33. Extract Username from Email
function extractUsernameFromEmail(email) {
  if (email.includes("@")) {
    console.log(email.split("@")[0]);
  } else {
    console.log(email);
  }
}

// 34. Repeat String
function repeatString(str, times) {
  let result = "";
  let i = 0;
  while (i < times) {
    result += str;
    i++;
  }
  console.log(result);
}
