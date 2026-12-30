/**
 * Les exercices qu'une lecon permet de faire : les questions ne sont proposees
 * que si la lecon en contient.
 */

import { EXERCISES, EXERCISE_TYPE } from '../exerciseTypes.js'

export function hasQuestions(lesson) {
  return (lesson?.questions?.length ?? 0) > 0
}

export function listAvailableExercises(lesson) {
  return EXERCISES.filter(
    (exercise) => exercise.type !== EXERCISE_TYPE.questions || hasQuestions(lesson)
  )
}
