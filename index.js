let submit =document.getElementById("submit");
let result = document.getElementById("result");
let diceResult = document.getElementById("diceResult");


submit.onclick = function () {
    let img = [];
    let numbers = [];
    let number = document.getElementById("number").value;
    if(number>6){
        result.textContent="Enter in btw 1-6 please:";
    }
    else{
    for (let j = 0; j < number; j++) {
       let num= ((Math.floor(Math.random() * 6)+1));
        numbers.push(num);
        img.push(`<img src="images/${num}.jpeg" alt=" Dice: ${num}">`);
    }
    result.textContent =`Dice: ${numbers.join(', ')}`;
    diceResult.innerHTML=img.join('');
    }
    

    
}