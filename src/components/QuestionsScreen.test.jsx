import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import QuestionsScreen from './QuestionsScreen.jsx'
import { DEFAULT_SETTINGS } from '../lib/storage/settingsRepository.js'

const lessonWithTwoQuestions = {
  id: 'demo',
  title: 'Jobs',
  questions: [
    {
      prompt: 'Is he a pilot?',
      french: 'Est-il pilote ?',
      picture: '👨‍✈️',
      answer: 'Yes, he is.',
      choices: ['No, he is not.', 'Yes, he is.'],
    },
    {
      prompt: 'Where is the ball?',
      french: 'Où est le ballon ?',
      scene: { object: '⚽', landmark: 'table', position: 'under' },
      answer: 'It is under the table.',
      choices: ['It is under the table.', 'It is on the table.'],
    },
  ],
}

function renderQuestionsScreen(lesson = lessonWithTwoQuestions) {
  const speechPlayer = { voice: null, speak: vi.fn().mockResolvedValue(), stop: vi.fn() }
  const onExerciseCompleted = vi.fn()

  render(
    <QuestionsScreen
      lesson={lesson}
      speechPlayer={speechPlayer}
      settings={DEFAULT_SETTINGS}
      onExerciseCompleted={onExerciseCompleted}
    />
  )

  return { speechPlayer, onExerciseCompleted, user: userEvent.setup() }
}

const answer = (user, choice) => user.click(screen.getByRole('button', { name: choice }))
const goToNextQuestion = (user) =>
  user.click(screen.getByRole('button', { name: /question suivante/i }))

describe('QuestionsScreen', () => {
  it('asks the question out loud as soon as it appears', async () => {
    const { speechPlayer } = renderQuestionsScreen()

    await waitFor(() =>
      expect(speechPlayer.speak).toHaveBeenCalledWith('Is he a pilot?', expect.anything())
    )
  })

  it('says the chosen answer out loud', async () => {
    const { speechPlayer, user } = renderQuestionsScreen()

    await answer(user, 'Yes, he is.')

    expect(speechPlayer.speak).toHaveBeenCalledWith('Yes, he is.', expect.anything())
  })

  it('invites the child to try again after a wrong answer', async () => {
    const { user } = renderQuestionsScreen()

    await answer(user, 'No, he is not.')

    expect(screen.getByText(/essaie encore/i)).toBeInTheDocument()
  })

  it('congratulates a right answer', async () => {
    const { user } = renderQuestionsScreen()

    await answer(user, 'Yes, he is.')

    expect(screen.getByText(/bravo/i)).toBeInTheDocument()
  })

  it('gives two stars for an answer found right away', async () => {
    const { user, onExerciseCompleted } = renderQuestionsScreen()

    await answer(user, 'Yes, he is.')
    await goToNextQuestion(user)

    expect(onExerciseCompleted).toHaveBeenCalledWith(
      expect.objectContaining({
        exerciseType: 'questions',
        subject: 'Is he a pilot?',
        earnedStars: 2,
      })
    )
  })

  it('gives one star for an answer found after a mistake', async () => {
    const { user, onExerciseCompleted } = renderQuestionsScreen()

    await answer(user, 'No, he is not.')
    await answer(user, 'Yes, he is.')
    await goToNextQuestion(user)

    expect(onExerciseCompleted).toHaveBeenCalledWith(expect.objectContaining({ earnedStars: 1 }))
  })

  it('gives no star for a question that was skipped', async () => {
    const { user, onExerciseCompleted } = renderQuestionsScreen()

    await goToNextQuestion(user)

    expect(onExerciseCompleted).not.toHaveBeenCalled()
  })

  it('shows where the object is for a position question', async () => {
    const { user } = renderQuestionsScreen()

    await goToNextQuestion(user)

    expect(screen.getByRole('img', { name: /regarde où est/i })).toHaveAttribute('data-position', 'under')
  })

  it('explains what to do when the lesson has no question', () => {
    renderQuestionsScreen({ id: 'empty', title: 'Empty' })

    expect(screen.getByText(/pas de questions/i)).toBeInTheDocument()
  })
})
