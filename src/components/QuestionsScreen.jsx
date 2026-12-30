import { useEffect, useState } from 'react'
import { hasQuestions } from '../lib/lessons/availableExercises.js'
import { starsForAnswer } from '../lib/scoring/rewards.js'
import { EXERCISE_TYPE } from '../lib/exerciseTypes.js'
import PositionScene from './PositionScene.jsx'
import Pictogram from './Pictogram.jsx'

/**
 * Questions : l'application pose une question en anglais, l'enfant touche la
 * reponse qui convient et l'entend prononcee.
 */

/** Laisse l'ecran s'afficher avant de parler, pour que l'enfant ne rate pas le debut. */
const DELAY_BEFORE_ASKING_MS = 250

export default function QuestionsScreen({ lesson, speechPlayer, settings, onExerciseCompleted }) {
  const questions = lesson?.questions ?? []

  const [currentQuestionPosition, setCurrentQuestionPosition] = useState(0)
  const [chosenAnswer, setChosenAnswer] = useState(null)
  const [attemptNumber, setAttemptNumber] = useState(0)

  const currentQuestion = questions[Math.min(currentQuestionPosition, questions.length - 1)]
  const isSolved = chosenAnswer !== null && chosenAnswer === currentQuestion?.answer

  useEffect(() => {
    if (!currentQuestion) return undefined

    const askingTimer = setTimeout(
      () => speechPlayer.speak(currentQuestion.prompt, {}).catch(ignoreSpeechFailure),
      DELAY_BEFORE_ASKING_MS
    )

    return () => clearTimeout(askingTimer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestionPosition, lesson?.id])

  useEffect(() => () => speechPlayer.stop(), [speechPlayer])

  if (!hasQuestions(lesson)) {
    return <p className="notice">Cette leçon n’a pas de questions.</p>
  }

  const say = (sentence, { slowly = false } = {}) =>
    speechPlayer.speak(sentence, { slowly }).catch(ignoreSpeechFailure)

  const chooseAnswer = (choice) => {
    say(choice)
    // Une fois la bonne reponse trouvee, les autres touches ne servent qu'a ecouter.
    if (isSolved) return

    setChosenAnswer(choice)
    setAttemptNumber(attemptNumber + 1)
  }

  const goToNextQuestion = () => {
    speechPlayer.stop()

    if (isSolved) {
      onExerciseCompleted({
        exerciseType: EXERCISE_TYPE.questions,
        lessonTitle: lesson.title,
        subject: currentQuestion.prompt,
        earnedStars: starsForAnswer({ attemptNumber }),
      })
    }

    setChosenAnswer(null)
    setAttemptNumber(0)
    setCurrentQuestionPosition((position) => (position + 1) % questions.length)
  }

  return (
    <>
      <div className="card word-card">
        {currentQuestion.scene ? (
          <PositionScene scene={currentQuestion.scene} />
        ) : (
          <div className="emoji"><Pictogram emoji={currentQuestion.picture} /></div>
        )}
        <div className="en">{currentQuestion.prompt}</div>
        {settings.showFrenchTranslation && <div className="fr">{currentQuestion.french}</div>}
      </div>

      <div className="row center">
        <button className="btn big" onClick={() => say(currentQuestion.prompt)}>
          🔊 Réécouter
        </button>
        <button className="btn amber big" onClick={() => say(currentQuestion.prompt, { slowly: true })}>
          🐢 Lentement
        </button>
      </div>

      <div className="answer-list">
        {currentQuestion.choices.map((choice) => (
          <button
            key={choice}
            className={`btn ${toneOfChoice(choice, chosenAnswer, currentQuestion.answer)}`}
            onClick={() => chooseAnswer(choice)}
          >
            {choice}
          </button>
        ))}
      </div>

      {chosenAnswer !== null && (
        <div className={`score-banner ${isSolved ? 'good' : 'low'}`} role="status">
          {isSolved ? '🎉 Bravo !' : '💪 Essaie encore !'}
        </div>
      )}

      <div className="row center">
        <button className="btn" onClick={goToNextQuestion}>
          ⏭️ Question suivante
        </button>
      </div>

      <p className="counter">
        {currentQuestionPosition + 1} / {questions.length}
      </p>
    </>
  )
}

/** Vert pour la bonne reponse trouvee, rouge pour l'erreur, neutre sinon. */
function toneOfChoice(choice, chosenAnswer, rightAnswer) {
  if (choice !== chosenAnswer) return 'ghost'

  return choice === rightAnswer ? 'green' : 'red'
}

/** Une lecture qui echoue ne doit jamais interrompre l'exercice. */
function ignoreSpeechFailure() {}
