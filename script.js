function fibs(n) {
    let arr = [];
    for (let i = 0; i < n; i++) {
        if (i == 0) {
            arr[i] = 0;
        } else if (i == 1) {
            arr[i] = 1;
        } else {
            arr[i] = arr[i - 2] + arr[i - 1];
        }
    }
    return arr;
}

function fibsRec(n) {
    if (n == 0) {
        return [];
    } else if (n == 1) {
        return [0];
    } else if (n == 2) {
        return [0, 1];
    }
    const arr =  fibsRec(n - 1);
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);

    return arr;
}

function mergeSort(arr) {
    if (arr.length == 1) return arr;

    let firstHalf = mergeSort(arr.slice(0, arr.length / 2));
    let scndHalf = mergeSort(arr.slice(arr.length / 2));

    let n = 0;
    let m = 0;
    let newArr = [];

    while (!(n + m === arr.length)) {
        if (firstHalf[n] >= scndHalf[m] || (firstHalf[n] === undefined)) {
            newArr[n + m] = scndHalf[m];
            m++;
        } else if (firstHalf[n] < scndHalf[m] || (scndHalf[m] === undefined)) {
            newArr[n + m] = firstHalf[n];
            n++;
        }
    }
    return newArr;
}

const arr = [
    42, -3, 17, 88, 0, 5, 5, 901, -22, 14,
    67, 2, 2, 999, -100, 34, 7, 321, 321, -1,
    56, 72, 18, -44, 900, 13, 4, 4, 77, 12,
    808, 3, -5, -5, 19, 76, 1500, 1, 1, 0,
    444, -8, 23, 55, 200, -12, 48, 3, 99, 77,
    12, 11, 2048, 6, 6, -7, -33, 15, 150, 222,
    314, -2, -2, 420, 8, 69, 101, -50, 23, 24,
    19, 75, 888, -9, -19, 73, 74, 1000, 501, 250,
    33, 27, -76, 81, 82, -400, 16, 444, 445, 19,
    603, 604, 605, -17, 777, -999, 57, 58, 59, 60,
    73, 74, 12, -1, 100, 101, 102, 103, 55, 56
  ];
console.log(mergeSort(arr));
