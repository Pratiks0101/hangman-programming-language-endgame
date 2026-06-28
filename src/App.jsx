import React from 'react'
import { languages } from "../languages"
import { clsx } from 'clsx'
import { getFarewellText, getRandomWord } from '../utils'
import Confetti from 'react-confetti'



const App = () => {

  const [currentWord, setCurrentWord] = React.useState(() => getRandomWord())
  const [guessedLetter, setGuessedLetter] = React.useState([])
  const [timer, setTimer] = React.useState(120)
  const [farewellMessage, setFarewellMessage] = React.useState("")



  const wrongGuessLetter = guessedLetter.filter(letter => !currentWord.includes(letter))
  const wrongGuessCount = wrongGuessLetter.length
  const maxGuessAllowed = languages.length -1
  const attemptRemaining = maxGuessAllowed - wrongGuessCount
  const isGameWon = [...currentWord].every(letter => guessedLetter.includes(letter))
  const isGameLost = (languages.length - 1 === wrongGuessCount) || (timer === 0)
  const isGameOver = isGameWon || isGameLost
  const lastGuessedLetter = guessedLetter[guessedLetter.length -1]
  const isGuessedWrong = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)



  React.useEffect(() => {
    const intervalTimer =  setInterval(() => {
      if(isGameOver || timer <= 0) {
        return null
      }
      setTimer(prevTimer => prevTimer - 1)
    }, 1000)
    return () => clearInterval(intervalTimer)
  }, [isGameOver, timer])

  const minutes = String(Math.floor(timer / 60)).padStart(2, '0')
  const seconds = String(timer % 60). padStart(2, '0')

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  function newGame() {
    setCurrentWord(() => getRandomWord())
    setGuessedLetter([])
    setTimer(120)
  }

  function addGuessedLetter(inputLetter) {
    setGuessedLetter(prevLetters => prevLetters.includes(inputLetter) ? prevLetters : [...prevLetters, inputLetter])

    const isWrong = !currentWord.includes(inputLetter)
    if(isWrong){
      const nextWrongCount = wrongGuessCount + 1
      const nextDeadLanguage = languages[nextWrongCount - 1]

      if(nextDeadLanguage){
        setFarewellMessage(getFarewellText(nextDeadLanguage.name))
      }
    }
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
        const showLetter = isGuessed || isGameLost ? letter.toUpperCase() : ""
        const revealLetter = isGameLost && !isGuessed
        return(
        <span 
        className={clsx('h-10 w-10 bg-[#323232] flex justify-center items-center text-xl border-b border-solid border-[#F9F4DA] mb-8',
          {
            "text-[#EC5D49]": revealLetter
          }
        )}
        key={index}>{showLetter ? letter.toUpperCase() : revealLetter}</span>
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
            className={clsx("h-9 w-9 text-[#1E1E1E] rounded-sm border border-solid border-[#D7D7D7] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
                    {
                      "bg-[#FCBA29]": !isGuessed,
                      "bg-[#10A95B]": isGuessedCorrect,
                      "bg-[#EC5D49]": isGuessedWrong,
                    }
            )}
            disabled={isGameOver}
            >
              {letter.toUpperCase()}
        </button>
        )
      })     


      function renderGameStatus() {
        if(isGameWon) {
          return (
            <>
              <h2 className="m-1 text-xl font-semibold">Game Win!</h2>
              <p className="m-1 ">Well done 🎉</p>
            </>
          )
        }
        if (isGameLost) {
          return (
            <>
              <h2 className="m-1 text-xl font-semibold">Game Over!</h2>
              <p className="m-1 ">You lose! Better start learning Assembly😭</p>
            </>
          )
        }
        if (!isGameOver && isGuessedWrong) {
          return (
            <>
              <p className='w-full min-h-18.5 text-center italic py-5 font-normal border border-dashed border-[#323232]'>
                {farewellMessage}
              </p>
            </>
          )
        }
        return null
      }

  return (
    <main className="flex flex-col items-center">
      {isGameWon && <Confetti />}
      <header className="text-center">
            <h1 className="font-medium text-xl text-[#F9F4DA]">Assembly: Endgame</h1>
            <p className="text-sm max-w-88 text-[#8E8E8E] mt-4 ">Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
        </header>

        <section className='w-full max-w-88 flex justify-between'>
          <p className='text-[#FCBA29]'>Time: 
              <span className='text-[#EC5D49] ml-1 font-black'> {minutes}:{seconds}</span>
          </p>
          <p className='text-[#FCBA29]'>Attempts Left: 
            <span className='text-[#EC5D49] ml-2 font-black'>{attemptRemaining}</span>
          </p>
        </section>

        <section className={clsx("mt-4 rounded-md flex flex-col items-center justify-center my-8 w-full max-w-88 min-h-18.5",
          {
            "opacity-0 invisible" : !isGameOver && !isGuessedWrong,
            "bg-[#10A95B]" : isGameWon,
            "bg-[#BA2A2A]": isGameLost,
            "bg-[#7A5EA7]": !isGameOver && isGuessedWrong
          }
        )}>
          {renderGameStatus()}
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

        {isGameOver && <button 
              className='bg-[#11B5E5] border border-solid border-[#D7D7D7] rounded-sm w-60 h-10 block mx-auto cursor-pointer' 
              onClick={newGame}
              >
                New Game
        </button>}
    </main>
  )
}

export default App
