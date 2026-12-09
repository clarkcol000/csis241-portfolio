## Browser Check
I tested both buttons in Chrome.


# domsday-practice
df  
Group 1 Review cycle starting code:

const action1 = document.querySelector("#action1");
const action2 = document.querySelector("#action2");
const msg= document.querySelector("#message");
const cnt = document.querySelector("#count");

let count = 0;

// Your code goes here.

function addCount(){

count++;


if(!(count < 4)){

count = 1;

}

cnt.textContent = count;

if(count == 1){msg.textContent = "Skip"}

else if(count == 2){msg.textContent = "Maybe"}

else if(count == 3){msg.textContent = "Must Watch";}

}

function rst(){

count = 0;

msg.textContent = "Unrated";

cnt.textContent = count;

}

action1.addEventListener("click", addCount);

action2.addEventListener("click", rst);
