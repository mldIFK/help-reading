import { afterEach, describe, expect, it, vi } from 'vitest'

describe('loadPronunciationDictionary', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('asks for the dictionary under the folder the app is published in', async () => {
    vi.stubEnv('BASE_URL', '/help-reading/')
    const fetchStub = vi.fn(() => Promise.resolve(new Response('', { status: 200 })))
    vi.stubGlobal('fetch', fetchStub)
    const { loadPronunciationDictionary } = await import('./pronunciationDictionaryLoader.js')

    await loadPronunciationDictionary()

    expect(fetchStub).toHaveBeenCalledWith('/help-reading/pronunciation/en-GB.txt')
  })
})
