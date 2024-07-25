// Step 1 : Generate randam no between 1 to 20.

let secretNumber = Math.trunc(Math.random() * 20) + 1
let score = 10
let highScore = 0

// console.log(secretNumber);

// Step 2: Game Logic 
// addEventListener

function displayMessage(message) {
document.querySelector(".message").textContent = message
}

document.querySelector(".check").addEventListener("click", function () {
    const inputValue = Number(document.querySelector(".guess").value)

    if (!inputValue){
        displayMessage(" ⛔ No Number!")
    } else if (inputValue === secretNumber){
        displayMessage("🎉 Correct Number!")

        document.querySelector(".number").textContent = secretNumber
        document.body.style.backgroundColor = "#60b347"
        document.querySelector(".guess").disabled = true

        if (score > highScore) {
            highScore = score
            document.querySelector(".highscore").textContent = highScore
        }
    } else if (inputValue !== secretNumber){
        if (score > 1) {
            if(inputValue > secretNumber){
                displayMessage("📉 Too high!")
            }else{
                displayMessage("📈 Too low!")
            }
            score -= 1
            document.querySelector(".score").textContent = score
            
        } else {
            displayMessage("💥🤯 You lost the game!")     
            document.querySelector(".score").textContent = 0
            document.querySelector(".guess").disabled = true       
        }
    }
}) 


document.querySelector(".restart").addEventListener("click", function () {
secretNumber = Math.trunc(Math.random() * 20) + 1
score = 10

displayMessage("Start guessing...")
document.querySelector(".score").textContent = score
document.querySelector(".number").textContent= "?"


// Input Box
document.querySelector(".guess").value = ""
document.querySelector(".guess").disabled = false

document.body.style.backgroundColor = "#9775fa"
})