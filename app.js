let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");
let messagecontainer = document.querySelector(".msg-container")
let newbtn = document.querySelector("#new-btn");


let turnO = true;
let count=0;


const winnerPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

let draw=()=>{
    if(coutn==9 && messagecontainer.classList.contains(".hide") ){
        msg.innerText="Match Draw";
        messagecontainer.classList.remove("hide");
    }
}
let resetgame=()=>{
    turnO=true;
    enableboxes();
    messagecontainer.classList.add("hide");
}
let showWinner=(winner)=>{
    msg.innerText=`Congratulation . Winner is ${winner}`;
    messagecontainer.classList.remove("hide");
    disableboxes();
}
let enableboxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
let disableboxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
let checkWinner = () => {
    for (pattern of winnerPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val == pos2val && pos2val == pos3val) {
                showWinner(pos1val);
            }
        }
    }
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
        count++;
        if(count==9 ){
        msg.innerText="Match Draw";
        messagecontainer.classList.remove("hide");
        turnO=true;
        coutn=0;
    }
        
    })
})

newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);