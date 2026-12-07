// Task 8: sortNumbers (Medium)
// Sort the scores from smallest to biggest and from biggest to smallest.
//
// - Use a compare function.
// - Sort a copy with slice(), so the original array stays the same.
// - Log the smallest-first array, then the biggest-first array, then the original array.
//
// Expected result:
// [9, 25, 70, 100]
// [100, 70, 25, 9]
// [70, 9, 100, 25]

const scores = [70, 9, 100, 25];
//sort modifies original array

// your code

const resAscending = scores.slice().sort((a,b) =>{
    // console.log({a,b});
    return a - b;
});
console.log(resAscending)
console.log(scores === resAscending);

const resDescending = scores.slice().sort((a,b) =>{
    // console.log({a,b});
    return b - a;
});
console.log(resDescending);
console.log(scores === resDescending);



// return a - b --> accending
//return b - a --> deccending
