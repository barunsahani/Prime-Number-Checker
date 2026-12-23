function checkPrime() {
  const input = document.getElementById('numberInput').value;
  const result = document.getElementById('result');
  const error = document.getElementById('error');

  result.textContent = '';
  error.textContent = '';

  if (input === '' || isNaN(input)) {
    error.textContent = 'Please enter a valid number.';
    return;
  }

  const number = parseInt(input);

  if (number <= 1) {
    result.textContent = `${number} is not a Prime Number.`;
    result.style.color = 'red';
    return;
  }

  let isPrime = true;

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    result.textContent = `${number} is a Prime Number.`;
    result.style.color = 'green';
  } else {
    result.textContent = `${number} is not a Prime Number.`;
    result.style.color = 'orange';
} 
}