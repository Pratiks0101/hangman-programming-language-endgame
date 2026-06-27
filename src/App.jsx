import React from 'react'
import { languages } from "../languages"
import { clsx } from 'clsx'
import { getFarewellText } from '../utils'



const App = () => {

  const [currentWord, setCurrentWord] = React.useState("react")

  const [guessedLetter, setGuessedLetter] = React.useState([])

  const wrongGuessLetter = guessedLetter.filter(letter => !currentWord.includes(letter))
  const wrongGuessCount = wrongGuessLetter.length

  const isGameWon = [...currentWord].every(letter => guessedLetter.includes(letter))
  const isGameLost = languages.length - 1 === wrongGuessCount
  const isGameOver = isGameWon || isGameLost


  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const deadLanguage = languages[wrongGuessCount - 1]
  console.log(deadLanguage ? deadLanguage.name : undefined)


  function addGuessedLetter(inputLetter) {
    setGuessedLetter(prevLetters => prevLetters.includes(inputLetter) ? prevLetters : [...prevLetters, inputLetter])
  }


  
  const languageChip = languages.map((language, index) => {
    const lostLanguage = index < wrongGuessCount
    console.log(lostLanguage)
    return(
      <span 
        key={index} 
        className={clsx("relative rounded-sm p-1", 
              {
                "before:content-['💀'] before:absolute before:flex before:items-center before:justify-center before:h-full before:w-full before:text-sm before:top-0 before:left-0 before:bg-black/70": lostLanguage
              })}
        style={{
          backgroundColor: language.backgroundColor,
          color: language.color
        }}
        >
          {language.name}
      </span>
    )  
  })
    
    const letterElement = 
      [...currentWord].map((letter, index) => {
        const isGuessed = guessedLetter.includes(letter) 
        const showLetter = isGuessed ? letter.toUpperCase() : ""
        return(
        <span 
        className='h-10 w-10 bg-[#323232] flex justify-center items-center text-xl border-b border-solid border-[#F9F4DA] mb-8'
        key={index}>{showLetter}</span>
        )
      })
    
    const keyboardElement = 
      [...alphabet].map(letter => {
        const isGuessed = guessedLetter.includes(letter)
        const isGuessedCorrect = isGuessed && currentWord.includes(letter)
        const isGuessedWrong = isGuessed && !currentWord.includes(letter)
        return(
        <button 
            onClick={() => addGuessedLetter(letter)}
            key={letter}
            className={clsx("h-9 w-9 text-[#1E1E1E] rounded-sm border border-solid border-[#D7D7D7] cursor-pointer",
                    {
                      "bg-[#FCBA29]": !isGuessed,
                      "bg-[#10A95B]": isGuessedCorrect,
                      "bg-[#EC5D49]": isGuessedWrong,
                    }
            )}
            >
              {letter.toUpperCase()}
        </button>
        )
      })     

  return (
    <main className="flex flex-col items-center">
      <header className="text-center">
            <h1 className="font-medium text-xl text-[#F9F4DA]">Assembly: Endgame</h1>
            <p className="text-sm max-w-88 text-[#8E8E8E] mt-4 ">Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
        </header>

        <section className={clsx("mt-4  rounded-md flex flex-col items-center my-8 w-full max-w-88",
          {
            "opacity-0 invisible" : !isGameOver,
            "bg-[#10A95B]" : isGameWon,
            "bg-[#BA2A2A]": isGameLost
          }
        )}>
          {isGameWon && (
            <>
              <h2 className="m-1 text-xl font-semibold">Game Win!</h2>
              <p className="m-1 ">Well done 🎉</p>
            </>
          )}
          {isGameLost && (
            <>
              <h2 className="m-1 text-xl font-semibold">Game Over!</h2>
              <p className="m-1 ">You lose! Better start learning Assembly😭</p>
            </>
          )}
          {!isGameOver && deadLanguage (
            <>
              <p></p>
            </>
          )

          }
        </section>

        <section className="flex flex-wrap gap-1 justify-center max-w-88">
          {languageChip}
        </section>

        <section className='mt-8 flex justify-center gap-0.5'>
          {letterElement}
        </section>

        <section className='flex flex-wrap gap-2 justify-center max-w-113 mb-8'>
          {keyboardElement}
        </section>

        {isGameOver && <button className='bg-[#11B5E5] border border-solid border-[#D7D7D7] rounded-sm w-60 h-10 block mx-auto cursor-pointer'>New Game</button>}
    </main>
  )
}

export default App
