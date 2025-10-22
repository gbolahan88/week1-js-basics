// Even or Odd Checker
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log(`${number} is Even`);
    } else {
        console.log(`${number} is Odd`);
    }
}
//% means "reminder"
// if the reminder when divided by 2 is 0 -> even, else odd.

// Test
checkEvenOdd(5);
checkEvenOdd(20);

//Temperature converter
// Celsius -> fahrenheit
function cToF(celsius) {
    const fahrenheit = (celsius * 9/5) + 32;
    console.log(`${celsius}^C = ${fahrenheit}^F`);
    return fahrenheit;
}

// fahrenheit -> Celsius  
function fToC(fahrenheit) {
    const celsius = (fahrenheit - 32) * 5/9;
    console.log(`${fahrenheit}^F = ${celsius.toFixed(1)}^C`);
    return celsius;
}
//.toFixed(1) rounds up to one decimal place
// return lets you reuse results later in your program


//Test
cToF(30);
fToC(86);

// Sudent Object and Average score
const student = {
    name: "Gbolahan",
    age: 24,
    course: "Web  Development",
    scores: [80, 90, 75, 85],

    getAverage: function () {
        let total = 0;
        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i];
        }
        const average = total / this.scores.length;
        console.log(`Average score: ${average.toFixed(2)}`);
        return average;
    }
};

//Test
student.getAverage();