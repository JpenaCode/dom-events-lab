// //====================================================================
// const calculator = document.querySelector('#calculator');

// calculator.addEventListener('click', (event) => {

//   if (event.target.classList.contains('number')) {
//   const value = event.target.innerText;
//   console.log(value);
// }

// if (event.target.innerText === '*') {
//   console.log('multiply');
// }
// });



// I used chatgpt for this lab, I was able to recall a lot of the structures but I have a hard time with coding syntax. 
// I found that I was able to make the elements and the variables. 
// I knew i needed if's and else's but I had a hard time figuring out what goes inside and in what order
// I understand every line and what it's doing but I still can't pull everything directly out of my brain and type it out by memory. 





/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let currentInput = '';  // this a variable and its a blank string. this is what appears inside the calculator display and changes using let
let firstNumber = 0; // this is a variable telling the webpage to start the calculator with a value of 0
let currentOperator = 0; // this is the variable for the operations your're going to use to do the math (*, /, +, -)

/*------------------------ Cached Element References ------------------------*/
const buttons = document.querySelectorAll('.button'); //this query selector make it easy to call all the buttons
const display = document.querySelector('.display'); // this query makes it so we can call the display

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {                           // this function makes an event listener whenever we click a button. buttons.forEach((button)) is the syntax to make sure this affect all the buttons. => make it a function 
  button.addEventListener('click', (event) => {         // addEventListener is the event listener a it tells the code to do something when we click a button
    const value = event.target.innerText;               // this makes the numbers and symbols inside the buttons be the value and what shows up in the display
    console.log(value);

    if (event.target.classList.contains('number')) {   // if is the function, event is the listener, target is the number or symbol that got clicked, classList tells the code were looking at a class, contains('number') it a method that checks if were looking at something in the number's class
      currentInput = currentInput + value; // this say look at whatever is inside the display and add the next number they clicked to the end (numbers)
      display.textContent = currentInput; // the current input is bassed off the text inside the buttons. this is whats going to show up on the display (numbers)
    } else if (value === '+' || value === '-' || value === '*' || value === '/') { // unless it's one of the math operation options
      if (currentInput !== '') {  // if what shows up in the display at the time isn't blank
        firstNumber = +currentInput; // this is the first number of the opertion, it based on the numbers the user chooses
        currentOperator = value; // this line is the operation the user chose, so the value of the * or + or - or / button is the operation
        currentInput = '';  // this clears the number when you pressed one of the operations buttons
        display.textContent = ''; // this is the cleared display ready to type the next number for the math operation
      } else if (firstNumber !== 0) { // the prior else line aimed at the first number, this line is any number after the first one of the operation
        currentOperator = value; // apply the next or prior operation
      }
    } else if (value === '=') { // now if they choose =
      if (currentOperator && firstNumber !== 0 && currentInput !== '') { // this line says give us the result of all the math
        const secondNumber = +currentInput; // this is the second number of the opertion, it based on the numbers the user chooses
        let result = 0; // this is the variable for the equals sign to change as a result of the prior line above

        if (currentOperator === '+') {  // this is what the + sign does
          result = firstNumber + secondNumber; // it adds the first number and the second number
        } else if (currentOperator === '-') { // this is what the - sign does
          result = firstNumber - secondNumber; // it subtracts the first number and the second number
        } else if (currentOperator === '*') { // this is what the * sign does
          result = firstNumber * secondNumber; // it multiplies the first number and the second number
        } else if (currentOperator === '/') { // this is what the / sign does
          result = firstNumber / secondNumber; // it devides the first number and the second number
        }

        display.textContent = result;   // this like display the answer to the operation on the display
        firstNumber = result; // this relabels the result of the operation to firstNumber to keep making more operations
        currentOperator = 0; // this makes it so that it clears the operation choice and you can choose another operation and keep going
        currentInput = ''; // this clears what the user typed so they start with a blank string
      }

    } else if (value === 'C') { // this line sets up what the C button does
      currentInput = ''; // just like the operations or the numbers after the operation of choice it clears the display
      firstNumber = 0; // the number value is 0
      currentOperator = 0; // the operation choice is cleared 
      display.textContent = ''; // the Clear button make a blank string, clears everything
    }
  });
});

/*-------------------------------- Functions --------------------------------*/

