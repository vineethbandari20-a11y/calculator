function display(a) {
    document.getElementById("dis").value += a;
}

function calculate() {
    let result = eval(document.getElementById("dis").value);
    document.getElementById("dis").value = result;
}

function clearDisplay() {
    document.getElementById("dis").value = "";
}