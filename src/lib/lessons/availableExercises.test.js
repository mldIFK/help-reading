import { describe, expect, it } from 'vitest'
import { hasQuestions, listAvailableExercises } from './availableExercises.js'

const exerciseTypesFor = (lesson) => listAvailableExercises(lesson).map((exercise) => exercise.type)

describe('hasQuestions', () => {
  it('is false for a missing lesson or an empty list', () => {
    expect(hasQuestions(undefined)).toBe(false)
    expect(hasQuestions({ questions: [] })).toBe(false)
  })
})

describe('listAvailableExercises', () => {
  it('offers the questions exercise only to a lesson that has questions', () => {
    expect(exerciseTypesFor({ questions: [{ prompt: 'Is it red?' }] })).toContain('questions')
    expect(exerciseTypesFor({ vocabulary: [] })).toEqual(['listening', 'readAloud', 'dictation'])
  })
})
