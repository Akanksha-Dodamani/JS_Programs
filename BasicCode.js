function IsPrime(number) {
    if (number <= 1) return false;

    for (let i = 2; i < number; i++) {
        if (number % i == 0) {
            console.log("It is not prime");
            return false;
        }
    }
    console.log("It is prime");
    return true;
}
console.log(IsPrime(5));


function FibonacciSeries(num) {
    let num1 = 0;
    let num2 = 1;
    let sum;
    if (num === 1) {
        return num1;
    } else if (num === 2) {
        return num2;
    } else {
        for (let i = 3; i <= num; i++) {
            sum = num1 + num2;
            num1 = num2;
            num2 = sum;
        }
        return num2;
    }
}

console.log(`Fibonacci series: ` + FibonacciSeries(5));

const numberArray = [2, 3, 4, 5, 6, 8, 3, 2, 4,];
function countEvenOddZero(numbers) {
    let evenCount = 0,
        oddCount = 0,
        zeroCount = 0;

    for (let i = 0; i < numbers.length; i++) {
        number = numbers[i];

        if (number == 0)
            zeroCount++;
        else if (number % 2 == 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }
    return {
        zeroCount, evenCount, oddCount
    }
}
const count = countEvenOddZero(numberArray);
console.log(`Zero Count: ` + count.zeroCount);
console.log(`Even Count: ` + count.evenCount);
console.log(`Odd Count: ` + count.oddCount);