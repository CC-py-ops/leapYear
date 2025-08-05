// Leap Year Checker Program

function isLeapYear(year) {
  // Check if divisible by 400 first (this covers the "unless" condition)
  if (year % 400 === 0) {
    return true;
  }
  // Check if divisible by 100 (this covers the "except" condition)
  else if (year % 100 === 0) {
    return false;
  }
  // Check if divisible by 4 (the basic leap year rule)
  else if (year % 4 === 0) {
    return true;
  }
  // If none of the above, it's not a leap year
  else {
    return false;
  }
}

// Function to check and display result in the required format
function checkLeapYear(year) {
  if (isLeapYear(year)) {
    console.log('Leap year.');
  } else {
    console.log('Not leap year.');
  }
}

// Test with the examples provided
console.log('Testing year 2400:');
checkLeapYear(2400); // Should output: Leap year.

console.log('\nTesting year 1989:');
checkLeapYear(1989); // Should output: Not leap year.

console.log('\nTesting year 2000 (from your example):');
checkLeapYear(2000); // Should output: Leap year.

console.log('\nTesting year 2100 (from your example):');
checkLeapYear(2100); // Should output: Not leap year.

// You can test any year by calling:
// checkLeapYear(yourYear);
