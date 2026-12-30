import { describe, expect, it } from 'vitest'
import { findBuiltInLesson, BUILT_IN_LESSONS } from './builtInLessons.js'
import { OBJECT_POSITIONS } from './objectPositions.js'

const englishWordsOf = (lessonId) =>
  findBuiltInLesson(lessonId).vocabulary.map((entry) => entry.english)

const promptsOf = (lessonId) =>
  findBuiltInLesson(lessonId).questions.map((question) => question.prompt)

const allQuestions = BUILT_IN_LESSONS.flatMap((lesson) => lesson.questions ?? [])

describe('beginner topic lessons', () => {
  it('teaches the names of jobs', () => {
    expect(englishWordsOf('jobs')).toEqual(
      expect.arrayContaining([
        'pilot',
        'fireman',
        'housewife',
        'pupil',
        'teacher',
        'policeman',
        'zookeeper',
      ])
    )
  })

  it('teaches the phase changes of water', () => {
    expect(englishWordsOf('water-changes')).toEqual(
      expect.arrayContaining(['ice', 'water', 'steam', 'melt', 'freeze', 'evaporate'])
    )
  })

  it('teaches what living things do', () => {
    expect(englishWordsOf('living-things')).toEqual(
      expect.arrayContaining(['living', 'non-living', 'grow', 'eat', 'drink', 'breathe', 'move'])
    )
  })

  it('teaches the four positions with "Where is" questions, each one illustrated', () => {
    const questions = findBuiltInLesson('where-is-it').questions.filter((question) => question.scene)

    expect(englishWordsOf('where-is-it')).toEqual(
      expect.arrayContaining(['in', 'on', 'under', 'next to'])
    )
    questions.forEach((question) => expect(question.prompt).toMatch(/^Where('s| is) the /))
    expect(new Set(questions.map((question) => question.scene.position))).toEqual(
      new Set(Object.values(OBJECT_POSITIONS))
    )
  })

  it('teaches toys and belongings', () => {
    expect(englishWordsOf('toys-belongings')).toEqual(
      expect.arrayContaining(['ball', 'doll', 'kite', 'bag', 'watch', 'umbrella'])
    )
  })

  it('teaches the playground games, each one with its own drawing', () => {
    const vocabulary = findBuiltInLesson('toys-belongings').vocabulary
    const playgroundGames = ['swing', 'seesaw', 'slide', 'roundabout', 'sandpit', 'climbing frame']

    playgroundGames.forEach((game) => {
      const entry = vocabulary.find((candidate) => candidate.english === game)

      expect(entry?.drawing ?? entry?.emoji, game).toBeTruthy()
    })
  })
})

describe('lesson questions', () => {
  it('asks both "Is he, she, it?" and "Where’s?" questions in every built-in lesson', () => {
    BUILT_IN_LESSONS.forEach((lesson) => {
      const prompts = (lesson.questions ?? []).map((question) => question.prompt)

      expect(prompts.some((prompt) => /^Is (he|she|it) /.test(prompt)), lesson.id).toBe(true)
      expect(prompts.some((prompt) => prompt.startsWith("Where's ")), lesson.id).toBe(true)
    })
  })

  it('asks at least six questions in every built-in lesson', () => {
    BUILT_IN_LESSONS.forEach((lesson) => {
      expect(lesson.questions.length, lesson.id).toBeGreaterThanOrEqual(6)
    })
  })

  it('has no lesson made only for practising questions', () => {
    expect(findBuiltInLesson('he-she-it')).toBeNull()
  })

  it('offers the right answer among several distinct choices', () => {
    expect(allQuestions.length).toBeGreaterThan(0)

    allQuestions.forEach((question) => {
      expect(question.choices, question.prompt).toContain(question.answer)
      expect(question.choices.length, question.prompt).toBeGreaterThanOrEqual(2)
      expect(new Set(question.choices).size, question.prompt).toBe(question.choices.length)
    })
  })

  it('does not always put the right answer first', () => {
    BUILT_IN_LESSONS.filter((lesson) => lesson.questions).forEach((lesson) => {
      const isAlwaysFirst = lesson.questions.every(
        (question) => question.choices[0] === question.answer
      )

      expect(isAlwaysFirst, `lesson ${lesson.id}`).toBe(false)
    })
  })

  it('illustrates every question and translates it into French', () => {
    allQuestions.forEach((question) => {
      expect(question.french, question.prompt).toBeTruthy()
      expect(question.picture || question.scene, question.prompt).toBeTruthy()
    })
  })
})
