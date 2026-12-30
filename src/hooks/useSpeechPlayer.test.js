import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useSpeechPlayer } from './useSpeechPlayer.js'
import { speakText } from '../lib/speech/speechSynthesisService.js'
import { playRecordedAudio } from '../lib/speech/recordedAudioPlaybackService.js'

vi.mock('../lib/speech/speechSynthesisService.js', () => ({
  isSpeechSynthesisAvailable: () => true,
  loadAvailableVoices: () => Promise.resolve([]),
  speakText: vi.fn(() => Promise.resolve()),
  stopSpeaking: vi.fn(),
}))

/** L'extrait enregistré reste « en cours » tant que le test ne le termine pas. */
let finishRecording

vi.mock('../lib/speech/recordedAudioPlaybackService.js', () => ({
  playRecordedAudio: vi.fn(() => new Promise((resolve) => (finishRecording = resolve))),
  stopRecordedAudioPlayback: vi.fn(() => finishRecording?.()),
}))

vi.mock('../lib/speech/wordRecordingStore.js', () => ({
  loadWordRecording: (word) => Promise.resolve(word === 'ice' ? new Blob() : null),
}))

const settings = { accent: 'en-GB', readingSpeed: 1, chosenVoiceIdentifier: null }
const spokenTexts = () => speakText.mock.calls.map(([text]) => text.trim())

async function startQuestionWithRecordedWord() {
  const { result } = renderHook(() => useSpeechPlayer(settings))
  let question

  await act(async () => {
    question = result.current.speechPlayer.speak('ice is cold')
  })
  expect(playRecordedAudio).toHaveBeenCalledTimes(1)

  return { speechPlayer: result.current.speechPlayer, question }
}

describe('useSpeechPlayer', () => {
  beforeEach(() => vi.clearAllMocks())

  it('does not resume an interrupted sentence once another one is asked', async () => {
    const { speechPlayer, question } = await startQuestionWithRecordedWord()

    await act(async () => {
      const answer = speechPlayer.speak('No, it is not.')
      finishRecording()
      await Promise.all([question, answer])
    })

    expect(spokenTexts()).toEqual(['No, it is not.'])
  })

  it('stays silent after being stopped in the middle of a sentence', async () => {
    const { speechPlayer, question } = await startQuestionWithRecordedWord()

    await act(async () => {
      speechPlayer.stop()
      await question
    })

    expect(spokenTexts()).toEqual([])
  })
})
