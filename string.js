function reverseString(str) {
    return str.split('').reverse().join('');
}

function countCharacters(str) {
    return str.length;
}

function capitalizeWords(str) {
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function runStringFunctions() {
    const input = document.getElementById("textInput").value;

    document.getElementById("reverse").innerText =
        "Reversed: " + reverseString(input);

    document.getElementById("count").innerText =
        "Character Count: " + countCharacters(input);

    document.getElementById("capitalize").innerText =
        "Capitalized: " + capitalizeWords(input);
}