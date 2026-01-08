function findThreeLettersWord(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length === 3) {
      return arr[i];
    }
  }
}

console.log(findThreeLettersWord(['Green', 'Red', 'Blue'])); 

// tap2

function countEvensAndOdds(arr) {
  let even = 0;
  let odd = 0;

  arr.map(function (num) {
    if (num % 2 === 0) {
      even++;
    } else {
      odd++;
    }
  });

  return { even: even, odd: odd };
}

console.log(countEvensAndOdds([1, 2, 3, 4, 5]));
