


let num1 = 0
let num2 = 0;
// const operator = prompt(" +, -, *, /");

// function add() {
//   const [num1, num2] = getInputValues();
//   document.getElementById("result").innerText = `Result: ${num1 + num2}`;
// }
// function subtract() {
//  const [num1, num2] = getInputValues();
//  document.getElementById("result").innerText = `Result: ${num1 - num2}`;
// }
// function multiply() {
//     const [num1, num2] = getInputValues();
//  document.getElementById("result").innerText = `Result: ${num1 * num2}`;
// }
// function divide() {
//     const [num1, num2] = getInputValues();
//  document.getElementById("result").innerText = `Result: ${num1 / num2}`;
// }

function calculate(operation) {
  num1= Number(document.getElementById("num1").value);
  num2= Number(document.getElementById("num2").value);

    console.log(num1)
    switch (operation) {
    case '+':
      result = num1 + num2;
      document.getElementById("result").innerText = `Result: ${result}`;
      return (result)
    case '-':
      result = num1 - num2;
    //    document.getElementById("result").innerText = `Result: ${result}`;
      return (result);
    case '*':
        result = num1 * num2;
        //  document.getElementById("result").innerText = `Result: ${result}`;
      return (result);
    case '/':
        result = num1 / num2;
        //  document.getElementById("result").innerText = `Result: ${result}`;
      return (result);
    default:
      return 'Error: Unsupported operation';
  }
}
console.log(calculate('+'))
console.log(calculate('-'))

console.log(calculate('*'))
console.log(calculate('/'))
