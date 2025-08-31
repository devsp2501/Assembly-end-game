import { useState } from "react"
import { clsx } from "clsx"
import { languages } from "./languages"
import { getFarewellText, getRandomWord } from "./utils"
import Confetti from "react-confetti"

export default function AssemblyEndgame() {
    // State values
    const [currentWord, setCurrentWord] = useState(() => getRandomWord())
    const [guessedLetters, setGuessedLetters] = useState([])

    // Derived values
    const numGuessesLeft = languages.length - 1
    const wrongGuessCount =
        guessedLetters.filter(letter => !currentWord.includes(letter)).length
    const isGameWon =
        currentWord.split("").every(letter => guessedLetters.includes(letter))
    const isGameLost = wrongGuessCount >= numGuessesLeft
    const isGameOver = isGameWon || isGameLost
    const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
    const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

    // Static values
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    function addGuessedLetter(letter) {
        setGuessedLetters(prevLetters =>
            prevLetters.includes(letter) ?
                prevLetters :
                [...prevLetters, letter]
        )
    }

    function startNewGame() {
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }

    const languageElements = languages.map((lang, index) => {
        const isLanguageLost = index < wrongGuessCount
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const className = clsx("chip", isLanguageLost && "lost")
        return (
            <span
                className={className}
                style={styles}
                key={lang.name}
            >
                {lang.name}
            </span>
        )
    })

    const letterElements = currentWord.split("").map((letter, index) => {
        const shouldRevealLetter = isGameLost || guessedLetters.includes(letter)
        const letterClassName = clsx(
            isGameLost && !guessedLetters.includes(letter) && "missed-letter"
        )
        return (
            <span key={index} className={letterClassName}>
                {shouldRevealLetter ? letter.toUpperCase() : ""}
            </span>
        )
    })

    const keyboardElements = alphabet.split("").map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isCorrect = isGuessed && currentWord.includes(letter)
        const isWrong = isGuessed && !currentWord.includes(letter)
        const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })

        return (
            <button
                className={className}
                key={letter}
                disabled={isGameOver}
                aria-disabled={guessedLetters.includes(letter)}
                aria-label={`Letter ${letter}`}
                onClick={() => addGuessedLetter(letter)}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    const gameStatusClass = clsx("game-status", {
        won: isGameWon,
        lost: isGameLost,
        farewell: !isGameOver && isLastGuessIncorrect
    })

    function renderGameStatus() {
        if (!isGameOver && isLastGuessIncorrect) {
            return (
                <p className="farewell-message">
                    {getFarewellText(languages[wrongGuessCount - 1].name)}
                </p>
            )
        }

        if (isGameWon) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        }
        if (isGameLost) {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }

        return null
    }

    return (
        <main>
            {
                isGameWon && 
                    <Confetti
                        recycle={false}
                        numberOfPieces={1000}
                    />
            }
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
            </header>

            <section
                aria-live="polite"
                role="status"
                className={gameStatusClass}
            >
                {renderGameStatus()}
            </section>

            <section className="language-chips">
                {languageElements}
            </section>

            <section className="word">
                {letterElements}
            </section>

            {/* Combined visually-hidden aria-live region for status updates */}
            <section
                className="sr-only"
                aria-live="polite"
                role="status"
            >
                <p>
                    {currentWord.includes(lastGuessedLetter) ?
                        `Correct! The letter ${lastGuessedLetter} is in the word.` :
                        `Sorry, the letter ${lastGuessedLetter} is not in the word.`
                    }
                    You have {numGuessesLeft} attempts left.
                </p>
                <p>Current word: {currentWord.split("").map(letter =>
                    guessedLetters.includes(letter) ? letter + "." : "blank.")
                    .join(" ")}</p>

            </section>

            <section className="keyboard">
                {keyboardElements}
            </section>

            {isGameOver &&
                <button
                    className="new-game"
                    onClick={startNewGame}
                >New Game</button>}
        </main>
    )
}

// import { useState } from 'react'
// import { languages } from './languages'
// import { getFarewellText } from './utils';
// import {words} from './words.js'
// import Confetti from "react-confetti"

// function App() {

//   const [currentWord, setCurrentWord] = useState(()=>getRandomWord());
//   const [guessedLetters, setGuessedLetters] = useState([]);
//   const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length;
//   const isGameLost = wrongGuessCount >= languages.length-1;
//   const isGameWon = currentWord.split("").every(letter => guessedLetters.includes(letter));
//   const isGameOver = isGameLost || isGameWon;
//   const lastGuessedLetter = guessedLetters[guessedLetters.length-1];
//   const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

//   function getRandomWord(){
//     const randomWord = Math.floor(Math.random()*words.length);
//     return words[randomWord];
//   }

//   function newGame(){
//     setCurrentWord(getRandomWord);
//     setGuessedLetters([]);
//   }
//   function addGuessedLetter(letter){
//     setGuessedLetters(prevLetter =>  prevLetter.includes(letter) ? prevLetter : [...prevLetter, letter])
//   }

//   const alphabet = "abcdefghijklmnopqrstuvwxyz"

//   const alphabetElements = alphabet.split("").map(letter =>{
//     const isGuessed = guessedLetters.includes(letter);
//     const isCorrect = isGuessed && currentWord.includes(letter);
//     const isWrong = isGuessed && !currentWord.includes(letter);

//     return (
//     <button key={letter}
//             style={{backgroundColor: isGuessed ? (isCorrect ? "green" : isWrong ? "red":""):""}}
//             onClick={()=>addGuessedLetter(letter)}
//             disabled={isGameOver}>
//             {letter.toUpperCase()}
//     </button>)})

//   const wordElements = currentWord.split("").map((letter,index) =>
//             <span key={index} style={{color:(isGameLost && !guessedLetters.includes(letter)) && "#EC5D49"}}>
//             {isGameLost ?
//               letter.toUpperCase(): guessedLetters.includes(letter) && letter.toUpperCase()
//             }
//             </span>)

//   const languageElements = languages.map((lang,index) =>
//   {
//     const isLanguageLost = index < wrongGuessCount;
//     return (<span key={lang.name} className={`chip ${isLanguageLost ? "lost":""}`}style={{color:lang.color, backgroundColor:lang.backgroundColor, padding:"2.5px", borderRadius:"3px"}}>
//       {lang.name}
//     </span>)
// } )

// function renderGameStatus(){
//   if(!isGameOver && isLastGuessIncorrect) {
//       return (<p style={{width:"350px", height:"90px", display: "flex",
//                         flexDirection: "column",justifyContent: "center",
//                         alignItems: "center",backgroundColor: "#7A5EA7",
//                         border: "1px dashed #323232"}}>

//         {getFarewellText(languages[wrongGuessCount-1].name)}</p>);
//     }
//     if(isGameWon) {
//       return (<>
//         <h3>You Win!</h3>
//         <p>Well Done! 🎉</p>
//       </>)
//     }
//     if(isGameLost){
//       return(<>
//         <h3>You Lost!</h3>
//         <p>Hard Luck!</p>
//       </>)
//       }
//     return null
// }

//   return (
//     <main>
//       {isGameWon && <Confetti/>}
//       <header>
//         <h3>Assembly: End Game</h3>
//         <p>Guess the word within 8 attempts to keep the
//           programming world safe from Assembly!
//         </p>
//       </header>
//       <section className='status'
//       style={{backgroundColor: isGameOver ? (isGameWon ? "#10A95B" : isGameLost ? "#BA2A2A":""):null}}>
//         {renderGameStatus()}
//       </section>
//       <section className='languages'>
//           {languageElements}
//       </section>
//       <section className='word'>
//         {wordElements}
//       </section>
//       <section className='alphabet'>
//         {alphabetElements}
//       </section>
//       {isGameOver && <button onClick={()=>newGame()} className="new-game">New Game</button>}

//     </main>
//   )
// }

// export default App
