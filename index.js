
const num=Math.floor(Math.random()*10);
let numEn=window.prompt("Guess the number");


console.log(num);
//window.prompt("Guess the number");

function NumGuess(){
    while(true){
        console.log(numEn);
        if(numEn==num){
            window.alert("You Guessed it right!");
            break;
        }
        else if(numEn<num){
            numEn=window.prompt("You Guessed it low!");
        }
        else{
            numEn=window.prompt("You Guessed it high!");
        }
    }    
}

NumGuess();
