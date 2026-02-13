// Program to check if a number is prime using a function.

function prime(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

let number = 7;

if (prime(number)) {
  console.log(number + " is a Prime number.");
} else {
  console.log(number + " is not a Prime number.");
}
