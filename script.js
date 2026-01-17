const boxes= document.querySelectorAll(".box")
const statusTxt= document.querySelector("#status")
const btnrestart= document.querySelector("#restart")
let X="<img src='../images/X img.png'>";
let O="<img src='../images/O img.png'>";

const win=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

let options=["","","","","","","","",""];

let currentplayer= X;
let player="X"
let running=false;
init();

function init(){
    boxes.forEach(box=>box.addEventListener("click",boxclick));
    btnrestart.addEventListener("click",restartgame);
    statusTxt.textContent=`${player} Your Turn`;
    running=true;
}

function boxclick(){
    const index=this.dataset.index;
    if(options[index]!="" || !running){
        return;
    }
    updatebox(this,index);
    checkwinner()

}

function updatebox(box,index){
    options[index]=player;
    box.innerHTML=currentplayer;

}

function changeplayer(){
    player=(player=="X")? "O":"X";
    currentplayer=(currentplayer==X)? O:X;

    statusTxt.textContent=`${player} Your Turn`;

}
function checkwinner(){
    let iswon=false;
    for(let i=0;i<win.length;i++){
        const condition= win[i]; //[0,1,2]//
        const box1=options[condition[0]];
        const box2=options[condition[1]];
        const box3=options[condition[2]];

        if(box1=="" || box2=="" || box3==""){
            continue;
        }
        if(box1==box2 && box2==box3){
            iswon=true;
            boxes[condition[0]].classList.add("win");
            boxes[condition[1]].classList.add("win");
            boxes[condition[2]].classList.add("win");
        }
    }
    if(iswon){
        statusTxt.textContent=`${player} won...`;
        running=false;

    }else if(!options.includes("")){
        statusTxt.textContent=`Game Draw`;
        running=false;
    }else{
        changeplayer()
    }

}

function restartgame(){
options=["","","","","","","","",""];
currentplayer= X;
player="X"
running=true;
statusTxt.textContent=`${player} Your Turn`;

boxes.forEach(box=>{
    box.innerHTML=""
    box.classList.remove("win");
})
}