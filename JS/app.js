// const buttons = document.querySelectorAll('.button')
// const display = document.querySelector('.display')
// const calculator = document.querySelector('#calculator');


// let num1 = ""
// let num2 = ""
// let operation = ""


// buttons.forEach((btn) => {
//     btn.addEventListener('click', (event)=> {
//         // console.log(event.target.innerText)

//         const btnValue = event.target.innerText;

//         //if you press num1 in calc the 0 from the variable also prints
//         if (num1 += btnValue) {
//             display.textContent = num1
//         }
//         else{
//             num2 += btnValue
//             display.textContent = num2
//         }

//         if (btnValue === "+") {
//             operation = "+"
//             display.textContent = operation
//         } else if(btnValue === "-"){
//             operation = "-"
//             display.textContent = operation
//         } else if(btnValue === "*"){
//             operation = "*"
//             display.textContent = operation
//         } else if(btnValue === "/"){
//             operation = "/"
//             display.textContent = operation
//         } else if(operation === "="){
//             operation = "="
//             display.textContent = operation
//         }

//         //cannot figure out the not a NaN error
//         if(btnValue === "=" && operation === "+"){
//             const add = `${num1 + num2}`
//             display.textContent = add
//         } else if(btnValue === "=" && operation === "-"){
//             const subtract = num1 - num2
//             display.textContent = subtract
//         } else if(btnValue === "=" && operation === "*"){
//             const multiply = num1 * num2
//             display.textContent = multiply
//         } else if(btnValue === "=" && operation === "/"){
//             const divide = num1 / num2
//             display.textContent = divide

//         //Glitch?
//         } else if(btnValue === "C"){
//             operation = "C"
//             display.textContent = ""
//         }
//     })
// })

const buttons = document.querySelectorAll('.button')
const display = document.querySelector('.display')
const calculator = document.querySelector('#calculator');

let num1 = ""
let num2 = ""
let operation = ""

// Helper to know if a value is an operator
function isOperator(value) {
  return value === "+" || value === "-" || value === "*" || value === "/";
}

buttons.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    const btnValue = event.target.innerText

    // 1) Clear button
    if (btnValue === "C") {
      num1 = ""
      num2 = ""
      operation = ""
      display.textContent = ""
      return
    }

    // 2) Equals button → do the calculation
    if (btnValue === "=") {
      if (num1 !== "" && num2 !== "" && operation) {
        const a = Number(num1)
        const b = Number(num2)
        let result

        if (operation === "+") {
          result = a + b
        } else if (operation === "-") {
          result = a - b
        } else if (operation === "*") {
          result = a * b
        } else if (operation === "/") {
          result = a / b
        }

        display.textContent = result

        // let result become new num1 so you can continue
        num1 = String(result)
        num2 = ""
        operation = ""
      }
      return
    }

    // 3) Operator buttons (+, -, *, /)
    if (isOperator(btnValue)) {
      // only set operation if we already have first number
      if (num1 !== "") {
        operation = btnValue
        display.textContent = operation
      }
      return
    }

    // 4) Number buttons
    // everything else at this point is a number (0–9)
    if (!operation) {
      // building first number
      num1 += btnValue
      display.textContent = num1
    } else {
      // building second number
      num2 += btnValue
      display.textContent = num2
    }
  })
})


// calculator.addEventListener('click', (event) => {
//   // This log is for testing purposes to verify we're getting the correct value
//   // You have to click a button to see this log
//   const btnValue = event.target.innerText;
//         // if you press num1 in calc the 0 from the variable also prints
//         if (event.target.classList.contains('number')) {
//             num1 += btnValue
//             display.textContent = num1
//         }

//         else{
//             num2 += btnValue
//             display.textContent = num2
//         }

//         if (btnValue === "+") {
//             operation = "+"
//             display.textContent = operation
//         } else if(btnValue === "-"){
//             operation = "-"
//             display.textContent = operation
//         } else if(btnValue === "*"){
//             operation = "*"
//             display.textContent = operation
//         } else if(btnValue === "/"){
//             operation = "/"
//             display.textContent = operation
//         }
//         //cannot figure out the not a NaN error
//         if(btnValue === "=" && operation === "+"){
//             const add = Number(num1) + Number(num2)
//             display.textContent = add
//             console.log(typeof(add))
//         } else if(btnValue === "=" && operation === "-"){
//             const subtract = num1 - num2
//             display.textContent = subtract
//         } else if(btnValue === "=" && operation === "*"){
//             const multiply = num1 * num2
//             display.textContent = multiply
//         } else if(btnValue === "=" && operation === "/"){
//             const divide = num1 / num2
//             display.textContent = divide

//         //Glitch?
//         } else if(btnValue === "C"){
//             operation = "C"
//             display.textContent = ""
//         }
//     })







