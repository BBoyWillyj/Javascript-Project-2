function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

function sumArray(arr) {
    return arr.reduce((acc, val) => acc + val, 0);
}

function filterArray(arr) {
    return arr.filter(num => num > 5); // example condition
}

function runArrayFunctions() {
    const input = document.getElementById("arrayInput").value;
    const arr = input.split(',').map(Number);

    document.getElementById("max").innerText =
        "Max: " + findMax(arr);

    document.getElementById("min").innerText =
        "Min: " + findMin(arr);

    document.getElementById("sum").innerText =
        "Sum: " + sumArray(arr);

    document.getElementById("filtered").innerText =
        "Filtered (>5): " + filterArray(arr);
}