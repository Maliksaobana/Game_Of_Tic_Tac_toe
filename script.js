/* 
    working on tic-tac

    * lets make the button have different inputs on click
    * make an array that its index has the value of the button text content
    * make the contents know there value and check good
    * make the score increace for players
    * make the score for individual players increase base on the value in the context
    * make a function that checks for resetting the game and starting all again

*/


const tacBtn = document.querySelectorAll(".tac_btn button"),
    gridToggle = document.querySelector(".side_bar_toggle"),
    playerFirstChoice = document.querySelector("#first_choice"),
    playerSecondChoice = document.querySelector("#second_choice"),
    firstChoiceItem = document.querySelector(".player_emojis_one"),
    secondChoiceItem = document.querySelector(".player_emojis_two"),
    selectOptions = document.querySelector("#select_option"),
    startGame = document.querySelector(".game_start"),
    fullResetGame = document.querySelector(".reset_game"),
    winnersMessage = document.querySelector(".winner_message");
let tacArray = [],
    gameToggle = document.querySelector(".game_toggle")
let btnIndex,
    toeGameOver = false,
    scoreForPlayerO = 0,
    scoreForPlayerX = 0;

let toeWord;

const itemToBeUSed = {
    letter: {
        playerOne: "O",
        playerTwo: "X"
    },
    emoji: {
        playerOne: "😍",
        playerTwo: "❤️"
    },
    NumberUse: {
        playerOne: 1,
        playerTwo: 2
    }
}

selectOptions.addEventListener("change", () =>{
    if(selectOptions.value == 'emoji') {
        firstChoiceItem.textContent = itemToBeUSed.emoji.playerOne
        secondChoiceItem.textContent = itemToBeUSed.emoji.playerTwo
    }else if(selectOptions.value == 'numbers') {
        firstChoiceItem.textContent = itemToBeUSed.NumberUse.playerOne
        secondChoiceItem.textContent = itemToBeUSed.NumberUse.playerTwo
    }else {
        firstChoiceItem.textContent = itemToBeUSed.letter.playerOne
        secondChoiceItem.textContent = itemToBeUSed.letter.playerTwo
    }
})


playerFirstChoice.addEventListener("change", (e) => {
    e.preventDefault()

    if(playerFirstChoice.checked) {
        toeWord = playerSecondChoice.nextElementSibling.textContent
        playerSecondChoice.disabled = true
    }else {
        playerSecondChoice.disabled = false
        toeWord = null
    }

})
playerSecondChoice.addEventListener("change", (e) => {
    e.preventDefault()

    if(playerSecondChoice.checked) {
        toeWord = playerFirstChoice.nextElementSibling.textContent
        playerFirstChoice.disabled = true
    }else {
        playerFirstChoice.disabled = false
        toeWord = null
    }

})

startGame.addEventListener("click", () => {
    if(playerFirstChoice.checked == false && playerSecondChoice.checked == false) {
        return
    }
    document.querySelector(".home_page").classList.add("toggle_game_mode")
    document.querySelector(".content").classList.remove("dont_display")
})

gameToggle.addEventListener("click",continueBtn)

tacBtn.forEach((element,index) => {

    element.addEventListener("click", () => {

        if(!toeGameOver){
            element.textContent = toeWord != playerSecondChoice.nextElementSibling.textContent ? toeWord = playerSecondChoice.nextElementSibling.textContent : toeWord = playerFirstChoice.nextElementSibling.textContent;

            btnIndex = index
            tacArray[btnIndex] = element.textContent
            checkResult()
        }
        else {
            return
        }
        
        // console.log(tacArray)       
    })

})

function checkResult() {
    if(tacArray[0]==tacArray[1] && tacArray[0]==tacArray[2] && tacArray[1]==tacArray[2] && tacArray[0] != undefined){
            if(tacArray[0] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
                
            }
        }else if(tacArray[0]==tacArray[3] && tacArray[3]==tacArray[6] && tacArray[0]==tacArray[6] && tacArray[0] != undefined) {
            if(tacArray[0] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            }
        }else if(tacArray[0]==tacArray[4] && tacArray[4]==tacArray[8] && tacArray[4]==tacArray[8] && tacArray[0] != undefined) {
            if(tacArray[0] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            }
        }else if(tacArray[1]==tacArray[4] && tacArray[4]==tacArray[7] && tacArray[1]==tacArray[7] && tacArray[1] != undefined) {
            if(tacArray[1] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            } // for 1,4,7
        }else if(tacArray[2]==tacArray[8] && tacArray[5]==tacArray[2] && tacArray[8]==tacArray[5] && tacArray[2] != undefined) {
            if(tacArray[2] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            }
        }else if(tacArray[5]==tacArray[3] && tacArray[3]==tacArray[4] && tacArray[5]== tacArray[4] && tacArray[3] != undefined) {
            if(tacArray[5] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            } // for 3,4,5
        }else if(tacArray[6]==tacArray[7] && tacArray[7]==tacArray[8] && tacArray[6]==tacArray[8] && tacArray[6] != undefined) {
            if(tacArray[6] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            }
        }else if(tacArray[6]==tacArray[4] && tacArray[4]==tacArray[2] && tacArray[6]==tacArray[2] && tacArray[6] != undefined) {
            if(tacArray[6] == playerFirstChoice.nextElementSibling.textContent) {
                scoreForPlayerX++
                document.querySelector("h2:first-child span").textContent = scoreForPlayerX
                winnersMessage.textContent = "player one wins"
                toeGameOver = true
                resetGame()
            }else {
                scoreForPlayerO++
                document.querySelector('h2:last-child span').textContent = scoreForPlayerO
                winnersMessage.textContent = "player two wins"
                toeGameOver = true
                resetGame()
            }
        }else {
            checkForDraw()
        }


        // console.log(scoreForPlayerO)
}


function continueBtn() {
    toeGameOver = false
    document.querySelector(".game_menu").style.display = "none"
    tacBtn.forEach(element => {
        element.textContent = null
    })
    // tacArray = [null]

    return tacArray.splice(0)
}

// function for clearing button tags

function checkForDraw() {
    if(tacArray[0] != undefined && tacArray[1] != undefined && tacArray[2] != undefined && tacArray[3] != undefined && tacArray[4] != undefined && tacArray[5] != undefined && tacArray[6] != undefined && tacArray[7] != undefined && tacArray[8] != undefined && toeGameOver == false) {
        toeGameOver = true
        winnersMessage.textContent = "game draw"
        resetGame()
    }
}

function resetGame() {
    document.querySelector(".game_menu").style.display = "block"
}

gridToggle.addEventListener("click", () => {
    document.querySelector(".page_wrapper").classList.toggle("reshape_grid")
})


fullResetGame.addEventListener("click", () => {
    toeGameOver = false
    scoreForPlayerO = 0;
    scoreForPlayerX = 0;
    tacBtn.forEach(element => {
        element.textContent = null
    })
    document.querySelector('h2:last-child span').textContent = scoreForPlayerO
    document.querySelector("h2:first-child span").textContent = scoreForPlayerX
    document.querySelector(".game_menu").style.display = "none"
    document.querySelector(".home_page").classList.remove("toggle_game_mode")
    document.querySelector(".content").classList.add("dont_display")
    playerFirstChoice.checked = false
    playerSecondChoice.checked = false
    playerFirstChoice.disabled = false
    playerSecondChoice.disabled = false
    selectOptions.value = 'letter';
    firstChoiceItem.textContent = itemToBeUSed.letter.playerOne
    secondChoiceItem.textContent = itemToBeUSed.letter.playerTwo

    return tacArray.splice(0)
})




// learn digress for OF and IN



/*
const learnItterationOf = ['name','fish','goat'];
const learnItterationIn = {
    myName: 'malik',
    age: 'not known'
}

for(let char in learnItterationIn) {
    console.log(learnItterationIn[char])
}
for(let char of learnItterationOf) {
    console.log(char)
}


*/
/* tacBtn.addEventListener("click", (e) => {
    e.target.textContent = toeWord == "X" ? toeWord = "O" : toeWord = "X";

    btnIndex = e.target.name

    tacArray[btnIndex] = e.target.textContent
    
    
}) */
