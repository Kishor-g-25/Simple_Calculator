function calc(op) {
    let v1 = parseFloat(document.getElementById("val1").value);
    let v2 = parseFloat(document.getElementById("val2").value);
    let res = document.getElementById("ans");
    if (isNaN(v1) || isNaN(v2)) {
        res.innerText = "Please enter numbers!";
        return;
    }
    if (op === '+') res.innerText = "Result: " + (v1 + v2);
    if (op === '-') res.innerText = "Result: " + (v1 - v2);
    if (op === '*') res.innerText = "Result: " + (v1 * v2);
    if (op === '/') res.innerText = (v2 === 0) ? "Cannot divide by zero!" : "Result: " + (v1 / v2);
}
function clr() {   
    document.getElementById("val1").value = "";
    document.getElementById("val2").value = "";
    document.getElementById("ans").innerText = "Result:";
}