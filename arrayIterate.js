/*
Instructions
    Complete each of the following tasks by writing code to manipulate the procided arrays. 
    Your colution should only use the iterator methods covered in the lesson: (.forEach(), 
    .map(), .filter(), .find(), .findIndex(), .some(), .every(), and .reduce()). Submit the 
    final version of the arrays as specified after each task.

Tasks

Task 1: Using forEach()
    1. Create an array of five of your favorite cities.
    2. Use forEach() to log each city name to the console in uppercase.
    3. Add comments to your code that show the expected output as it would be formatted to the console.

Task 2: Transforming with map()
    1. Create an array called numbers with the numbers 1-5.
    2. Use map() to create a new array called squares where each number is squared.
    3. Log the new array.
    4. Add comments to your code that show the expected output as it would be formatted to the console.

Task 3: Filtering with filter()
    1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, and 100.
    2. Use filter() to create a new array called highScores that only contains the scores greater than or equal to 80.
    3. Log the new array.
    4. Add comments to your code that show the expected output as it would be formatted to the console.

Task 4: Finding with find() and findIndex()
    1. Create an array called favoriteFood that contains a list of your favorite dishes. Try to add 5 or 6 elements.
    2. Use find() to locate the first food with more than 4 letters.
    3. Use findIndex() to find the index of that food.
    4. Log each of these results.
    5. Add comments to your code that show the expected output as it would be formatted to the console.

Taskl 5: Checking conditions with some() and every()
    1. Create an array called temperatures that contain a list of 5 temperatures from the forcast for your city.
    2. Use some() to check whether any temperatures are above 90 degrees.
    3. Use every() tp check if all temperatures are above 50 degrees.
    4. Log the results as a single array.
    5. Add comments to your code that show the expected output as it would be formatted to the console.

Task 6: Reducing with reduce()
    1. Decide on a total budget for birthday gifts.
    2. Create an array called prices that contains the prices of 4 items you would like to purchase as gifts.
    3. Use reduce() to subtract each item's price from your total budget. If the number is 0 or greater, you will know these items fit witrhin your budget.
    4. Log the results.
    5. Add comments to your code that show the expected output as it would be formatted to the console.

*/

//Task 1
console.log("\n");
let cities = ["St. Louis", "Presque Isle", "Estes Park", "San Sebastian", "Tokyo"];
cities.forEach(city => {
    console.log(city.toUpperCase());
});

// Output
/*
ST. LOUIS
PRESQUE ISLE
ESTES PARK
SAN SEBASTIAN
TOKYO
*/
console.log("\n");


// Task 2
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);

// Output
// [1, 4, 9, 16, 25]
console.log("\n");


//Task 3
let scores = [85, 42, 90, 75, 30, 100];
highScores = scores.filter(score => score >= 80);
console.log(highScores);

// Output
// [85, 90, 100]
console.log("\n");


// Task 4
let favoriteFood = ["Pizza", "Cheeseburger", "Pasta Alfredo", "Nachos", "Milkshake", "Ice Cream"];
let foodOver4 = favoriteFood.find(food => food.length > 4);
let foodIndex = favoriteFood.findIndex(food => food === foodOver4);
console.log(foodOver4);
console.log(foodIndex);

//Output
// Pizza
// 0
console.log("\n");


//Task 5
let temperatures = [62, 77, 82, 62, 61];
let someAbove90 = temperatures.some(temp => temp > 90);
let allAbove50 = temperatures.every(temp => temp > 50);
let tempValues = [someAbove90, allAbove50];
console.log(tempValues);

//Output
// [false, true]
console.log("\n");


//Task 6
let prices = [44.95, 49.95, 39.95, 55];
let isEnough = prices.reduce((budget, price) => budget - price, 300);
console.log(isEnough.toFixed(2));

//Output
// 110.15
