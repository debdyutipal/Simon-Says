let gameSeq=[];
let userSeq=[];
let highestScore=0;
let h3=document.querySelector("h3");
let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h2=document.querySelector("h2");

document.addEventListener("keypress", function() {
    if(started==false){
        console.log("game is started");
        started=true;
        levelUp();
        h3.innerText=`Highest Score : ${highestScore}`;
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")},250
    );
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")},250
    );
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let ranIdx=Math.floor(Math.random()*4);
    let ranColor=btns[ranIdx];
    let ranBtn=document.querySelector(`.${ranColor}`);
    gameSeq.push(ranColor);
    console.log(gameSeq);
    gameFlash(ranBtn);
}
function checkAns(idx){
    // console.log("current level : ",level);
    
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
       h2.innerHTML=`game is over! your score was <b>${level}</b> <br/> press any key to start.`;
       if(highestScore<level){
       
       highestScore=level;
       }
       h3.innerText=`Highest Score : ${highestScore}`;
       document.querySelector("body").style.backgroundColor="red";
       setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
       },100);
       reset();
    }
}

function btnPress(){
   let btn=this;
   userFlash(btn);

   userColor=btn.getAttribute("id");
   userSeq.push(userColor);
   checkAns(userSeq.length-1);
}


let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
    
}