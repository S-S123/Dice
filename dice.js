
function play(){
    function rollDice(){
    let rndNo=Math.floor(Math.random()*6)+1;
    return rndNo;
}
let p1=rollDice();
document.querySelector(".img1").setAttribute("src", "images/dice"+p1+".png");

let p2=rollDice();
document.querySelector(".img2").setAttribute("src", "images/dice"+p2+".png");

function checkWinner(p1,p2){
    if(p1>p2){
        return "Player 1 wins";
    }else if(p2>p1){
        return "Player 2 wins";
    }else{
        return "Draw";
    }
}

document.querySelector("h1").textContent=checkWinner(p1,p2);
    
}

