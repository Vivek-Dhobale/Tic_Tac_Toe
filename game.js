let boxses = document.querySelectorAll(".box");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let newGameBtn = document.querySelector("#new-game");
let resetBtn = document.querySelector("#reset-btn");
let changeColor = document.querySelector(".change");

let turno = true;
let count = 0;

const winPtterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [6, 4, 2],
];

 const resetGame = () => {
    turno = true;
    count = 0;
    enableBoxses();
    msgContainer.classList.add("hide");
   
 }


boxses.forEach((box) => {

   box.addEventListener("click" ,() => {

    if(turno){
        box.innerText = "o";
        box.classList.add("change");
        turno = false;
    
    }
    else{
        box.innerText = "x";
        box.classList.remove("change");
        turno = true;
    }
    box.disabled = true;
    count++;

    const gameDraw = () => {
        msg.innerText = `Game was Draw.`;
        msgContainer.classList.remove("hide");
        disbleBoxses();
        };


    
    let isWinner = checkWinner();
    
    if (count === 9 && !isWinner) {
      gameDraw();
    }
    


   });  
});

   const disbleBoxses = () => {

    for(let box of boxses){
        box.disabled = true;
    }

   }

   const enableBoxses = () => {

    for(let box of boxses){
        box.disabled = false;
        box.innerText = "";
    }

   }





 let shoWinner = (winner) => {
    msg.innerHTML = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
  
    disbleBoxses();


 }

const checkWinner = () => {

    for(let pattern of winPtterns){
        
       let pos1Val = boxses[pattern[0]].innerText;
       let pos2Val = boxses[pattern[1]].innerText;
       let pos3Val = boxses[pattern[2]].innerText; 

       if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
        if(pos1Val === pos2Val && pos2Val  === pos3Val){
           
            shoWinner(pos1Val);
        
        }
    }
      
    }
   
}

newGameBtn.addEventListener("click" ,resetGame);
resetBtn.addEventListener("click" , resetGame);


// const changColor = () => {

//    boxses.forEach((box) => {
//     box.addEventListener("click" , () => {
//         if(turno){
//             changeColor.classList.add("change");
//         }
//         else{
//             changeColor.classList.remove("change")
//         }
//     })
//    })

// }