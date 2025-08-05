function handleKeyboardKeyUpEvent(event){
        const playerPressed = event.key;
        if(playerPressed === 'Escape'){
            gameOver();
        }

        const currentAlphabetElement = document.getElementById('current-alphabet');
        const currentAlphabet = currentAlphabetElement.innerText;
        const expectedAlphabet = currentAlphabet.toLowerCase();
        if(playerPressed === expectedAlphabet){

          const currentScore = getTextElementValueById('current-score');
          const updatedScore = currentScore + 1;
          setTextElementById('current-score', updatedScore);

            // --------------------------------------------------
            // // update score:
            // // 1. get the current score
            // const currentScoreElement = document.getElementById('current-score');
            // const currentScoreText = currentScoreElement.innerText;
            // const currentScore = parseInt(currentScoreText);
            // console.log(currentScore);
            // // 2. increase the score by 1
            // const newScore = currentScore +1;

            // // 3. show the updated score\
            // currentScoreElement.innerText = newScore;
            // // start a new round
            removeBackgroundColorById(expectedAlphabet);
            continueGame();
        }
        else{
            const currentLife = getTextElementValueById('current-life');
            const updatedLife = currentLife - 1; 
            setTextElementById('current-life', updatedLife);

            if(updatedLife === 0){
                gameOver();
            }
            // --------------------------------------------------------
            // // step-1: get the current life number
            // const currentLifeElement = document.getElementById('current-life');
            // const currentLifeText = currentLifeElement.innerText;
            // const currentLife = parseInt(currentLifeText);

            // // step-2: reduce the life count
            // const newLife = currentLife - 1;
            // // step-3: display the updated life count
            // currentLifeElement.innerText = newLife;
            
        }
    }
    document.addEventListener('keyup', handleKeyboardKeyUpEvent)


function continueGame(){
    // step -1 generate a random alphabet 
    const alphabet = getARandomAlphabet()
    // set random generated alphabet to the screen (show it)
    const currentAlphabetElement = document.getElementById('current-alphabet');
    currentAlphabetElement.innerText = alphabet;
    // set background color 
    setBackgroundColorById(alphabet);

    
}

function play(){
    // hide everything show only the playground
    hideElementById('home-section');
    hideElementById('final-score');
    showElementById('playground-section');
    // reset score and life
    setTextElementById('current-life', 5);
    setTextElementById('current-score', 0);

    continueGame()
}
function gameOver(){
    hideElementById('playground-section')
    showElementById('final-score');
    // update final score
    // 1. get the final score
    const lastScore = getTextElementValueById('current-score');
    setTextElementById('last-score', lastScore);
    const currentAlphabet = getElementTextById('current-alphabet');

    removeBackgroundColorById(currentAlphabet);

     


}