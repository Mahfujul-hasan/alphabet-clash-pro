function play(){
    hideElementById('home-section');
    showElementById('playground-section')
    continueGame()
}
function continueGame(){
    // step -1 generate a random alphabet 
    const alphabet = getARandomAlphabet()
    // set random generated alphabet to the screen (show it)
    const currentAlphabetElement = document.getElementById('current-alphabet');
    currentAlphabetElement.innerText = alphabet;
    // set background color 
    setBackgroundColorById(alphabet);
}