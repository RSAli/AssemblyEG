import { useState } from 'react'
import Header from './Header.jsx'
import { languages } from './languages.js'
import Chip from './Chip.jsx'
import clsx from 'clsx' 
import { getFarewellText } from './utils.js'
import { getRandomWord } from './utils.js'
import Confetti from 'react-confetti'


function App() {

  const [lastGuessedLetter, setLastGuessedLetter] = useState(true)
  const [guessedLetters, setGuessedLetters] = useState([])
  const [currentWord, setCurrentWord] = useState(() => getRandomWord().toUpperCase())

  function addGuessedLetter(letter) {
    setGuessedLetters(prev => 
      prev.includes(letter) ? prev :  
      [...prev, letter])
    setLastGuessedLetter(currentWord.includes(letter))
  }

  function resetGame() {
    setGuessedLetters([])
    setCurrentWord(() =>getRandomWord().toUpperCase())
    setLastGuessedLetter(true)
  }
  console.log(currentWord)  
 
  
  // create an array of the alphabet to render the keyboard buttons
  const alpha = Array.from(Array(26)).map((e, i) => i + 65);
  const alphabet = alpha.map((x) => String.fromCharCode(x));

  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length 
  
  //console.log(wrongGuessCount)
  const ChipArr = languages.map((language, index) =>  <Chip language={language} key={language.name} isLost={wrongGuessCount - index} />)
  
  // split the current word into letters, and check if every letter is included in the guessed letters array. If so, the game is won.
  const isGameWon = currentWord.split("").every(letter => guessedLetters.includes(letter))
  
  const isGameLost = wrongGuessCount >= languages.length
  const isGameOver = isGameWon || isGameLost
  //const isWinner = currentWord.split("").every(letter => guessedLetters.includes(letter))   
   
   const letterSpans = currentWord.split("").map((letter, index) => {
    const shouldReveal = isGameLost || guessedLetters.includes(letter)
    const letterClass = clsx("letter", isGameLost && !guessedLetters.includes(letter) && "lostG")
    return (
      <span className={letterClass} key={index}>
        {shouldReveal? letter : " "}
      </span>
    )
  })
 
  
  // create the keyboard buttons, and add classes to indicate if the letter is correct, wrong, or not used yet. 
  // Also add an onClick handler to add the letter to the guessed letters array.
  //console.log(getFarewellText("hello world"))
  const keyboard= alphabet.map(letter => {
    const isUsed = guessedLetters.includes(letter)
    const isCorrect = currentWord.includes(letter) && isUsed
    const isWrong = !currentWord.includes(letter) && isUsed
   
    return (  
      <button 
        disabled={isGameOver}
        className={clsx("key", isCorrect && "correct", isWrong && "wrong")} 
        onClick={() => addGuessedLetter(letter)} key={letter}
        aria-disabled={isUsed}
        aria-label={`Letter ${letter}`}
      >
        {letter}
      </button>
    )
  })
  
  const newGameClass = clsx(isGameWon ? "new-game-won" : "new-game-lost")

  return (
    
   <main>
      <Header />   
      
      {isGameWon && (
            <div aria-live="polite" role="status" className="statusWin">
                <h2>You Win!</h2>
                <p>Well Done! 🎉 </p>    
                <Confetti
                  recycle={false}
                  numberOfPieces={1000}
                />
            </div>
           
      )}
      {isGameLost && (
            <div aria-live="polite" role="status"className="statusLose">
                <h2>You Lose!</h2>
                <p>Try again, if you like. </p>    
            </div>
      )}
      {!isGameOver && (
        <div aria-live="polite" role="status" className="statusPlaying">
          <h2> {lastGuessedLetter === true ? "Guess the Word!" : getFarewellText(languages[wrongGuessCount -1].name)} </h2>
          <p>You have {languages.length - wrongGuessCount} attempts left.</p>    
        </div>
      )}

      <section className="language-list">
        {ChipArr}
      </section>
      <section className="letter-list">
        {letterSpans}
      </section>
      <section className="keyboard">
        {keyboard}
      </section>
      {isGameOver &&  <button className={newGameClass} onClick={resetGame}>New Game</button>}

      {/* Add a section for screen readers to announce the last guessed letter and the current state of the word. */}
      <section className="sr-only" aria-live="polite" role="status">
          <p> {currentWord.includes(lastGuessedLetter) ? `${lastGuessedLetter} is in the word` : `${lastGuessedLetter} is not in the word` }</p>
          <p>Current Word: {currentWord.split("").map(letter => guessedLetters.includes(letter) ? letter + "." : "blank.").join(" ")}</p>
      </section>

    </main>
  )
}

export default App

 // The Main containers are the header, game status board, list languages, word trying to spell, keyboard, the new gamebutton.
 // values saved in state include letters chosen, languages lost, wrong guesses, correct guesses, the word to spell, and the game status (win/lose/playing).
 // the user will interact by choosing letters, we need to halde these inputs and update the state accordingly.