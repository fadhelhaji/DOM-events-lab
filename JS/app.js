const buttons = document.querySelectorAll('.button')
const display = document.querySelector('.display')
const calculator = document.querySelector('#calculator');


let num1 = ""
let num2 = ""
let operation = ""


buttons.forEach((btn) => {
    btn.addEventListener('click', (event)=> {
        // console.log(event.target.innerText)

        const btnValue = event.target.innerText;

        //if you press num1 in calc the 0 from the variable also prints
        if (num1 += btnValue) {
            display.textContent = num1
        }
        else{
            num2 += btnValue
            display.textContent = num2
        }

        if (btnValue === "+") {
            operation = "+"
            display.textContent = operation
        } else if(btnValue === "-"){
            operation = "-"
            display.textContent = operation
        } else if(btnValue === "*"){
            operation = "*"
            display.textContent = operation
        } else if(btnValue === "/"){
            operation = "/"
            display.textContent = operation
        } else if(operation === "="){
            operation = "="
            display.textContent = operation
        }

        //cannot figure out the not a NaN error
        if(btnValue === "=" && operation === "+"){
            const add = `${num1 + num2}`
            display.textContent = add
        } else if(btnValue === "=" && operation === "-"){
            const subtract = num1 - num2
            display.textContent = subtract
        } else if(btnValue === "=" && operation === "*"){
            const multiply = num1 * num2
            display.textContent = multiply
        } else if(btnValue === "=" && operation === "/"){
            const divide = num1 / num2
            display.textContent = divide

        //Glitch?
        } else if(btnValue === "C"){
            operation = "C"
            display.textContent = ""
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







