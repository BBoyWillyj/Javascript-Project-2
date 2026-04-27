function factorial(n) {
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function fibonacci(n) {
    let seq = [0, 1];

    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }

    return seq.slice(0, n);
}

function runMathFunctions() {
    const num = Number(document.getElementById("numInput").value);

    document.getElementById("factorial").innerText =
        "Factorial: " + factorial(num);

    document.getElementById("prime").innerText =
        "Is Prime: " + isPrime(num);

    document.getElementById("fibonacci").innerText =
        "Fibonacci: " + fibonacci(num);
}