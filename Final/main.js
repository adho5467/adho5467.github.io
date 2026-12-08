const numbers = document.querySelectorAll('.digit');
const startButton = document.querySelector('.start-button');
const stopButton = document.querySelector('.stop-button');
const enterButton = document.querySelector('.enter-button')
const result = document.querySelector('.result');

startButton.addEventListener('click', startFunc);
stopButton.addEventListener('click', stopFunc);
enterButton.addEventListener('click', enterFunc);

let checkRunning = false; //initially set to false bc nothing has started yet
let currentNum = 0; //I want to set numbers 1 by 1 sequentially
let intervals = []; //array to store intervals and track nums

function random(){
  return Math.floor(Math.random() * 10); //generate a random number 1-9, modeled after ica13
}

function spinNums(i){
    intervals[i] = setInterval(function(){ //use built in function setInterval to constantly spin nums by calling func based on timed intervals, I set the time interval to be frustrating but not impossible

        numbers[i].textContent = random(); //set index i to a random num
    }, 250);
}

function startFunc() {

    // dont want multiple instances running at once so if one is running return
    if(checkRunning){
        return;
    }
    checkRunning = true; //instance is running
    currentNum = 0; //reset to start
    result.textContent = "";

    for(let i = 0; i < numbers.length; i++){//spin all numbers in numbers
        spinNums(i);
    }

}

function stopFunc(){
    if(!checkRunning){//if nothing running nothing to stop
        return;
    }

    if(currentNum < numbers.length){
        clearInterval(intervals[currentNum]); //built in func that stops the repeating timer, freezing the number
        currentNum++; //move onto next num
    }

    if(currentNum === numbers.length){ //out of numbers, all numbers set!
        checkRunning = false;
    }

}

function enterFunc(){ //print results
    let resultNum = "";
    for(let i = 0; i < numbers.length; i++){
        resultNum += numbers[i].textContent;
    }

    result.textContent = "Your phone number is " + resultNum;
}