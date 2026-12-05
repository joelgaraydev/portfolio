import type { AssistantAnswer } from './assistant'
import { $, $$ } from './dom'
import { fillTime } from './time'
import type { Locale } from './types'

const MAX_QUESTION_LENGTH = 140

type PreparedKey = {
  text: string
  singleWord: boolean
  wordCount: number
}

type PreparedAnswer = {
  answer: AssistantAnswer
  keys: PreparedKey[]
}

type AssistantModule = typeof import('./assistant')

let assistantPromise: Promise<AssistantModule> | null = null
let preparedAnswers: PreparedAnswer[] | null = null

function loadAssistant(): Promise<AssistantModule> {
  assistantPromise ??= import('./assistant').catch((error) => {
    // Let the next interaction retry after a transient network failure.
    assistantPromise = null
    throw error
  })
  return assistantPromise
}

function prepareAnswers(answers: AssistantAnswer[]): PreparedAnswer[] {
  return answers.map((answer) => ({
    answer,
    keys: answer.keys
      .map((key) => normalizeText(key))
      .filter((key) => key.length > 0)
      .map((key) => {
        const wordCount = key.split(' ').length
        return { text: key, singleWord: wordCount === 1, wordCount }
      })
  }))
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeQuestion(value: string): string {
  return normalizeText(value)
    .replace(/\bq\b/g, 'que')
    .replace(/\bke\b/g, 'que')
    .replace(/\bk\b/g, 'que')
    .replace(/\bxq\b/g, 'porque')
    .replace(/\bporq\b/g, 'porque')
    .replace(/\bpa\b/g, 'para')
    .replace(/\bxa\b/g, 'para')
}

export function initConsole(): void {
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  const currentLanguage: Locale =
    document.documentElement.lang === 'es' ? 'es' : 'en'

  const consoleForm = $<HTMLFormElement>('[data-console-form]')
  const consoleInput = $<HTMLInputElement>('#ask')
  const consoleLog = $<HTMLElement>('[data-console-log]')
  const consoleLive = $<HTMLElement>('[data-console-live]')
  const consoleError = $<HTMLElement>('[data-console-error]')
  const promptButtons = $$<HTMLButtonElement>('[data-prompt-en]')
  const promptsScroll = $<HTMLElement>('[data-console-prompts]')
  const promptsTrack = $<HTMLElement>('[data-console-prompts-track]')
  // UI strings live in the markup so the full EN/ES dictionaries stay out of
  // the client bundle. The console only needs these three labels.
  const strings = {
    you: consoleForm?.dataset.you ?? 'You',
    required: consoleForm?.dataset.errorRequired ?? 'Type a question first.',
    long:
      consoleForm?.dataset.errorLong ?? 'Keep it to 140 characters or fewer.'
  }

  async function getAnswer(question: string): Promise<string> {
    const { assistantAnswers, assistantFallback } = await loadAssistant()
    const answers = preparedAnswers ?? prepareAnswers(assistantAnswers)
    preparedAnswers = answers

    const normalized = normalizeQuestion(question)
    const words = normalized.split(' ').filter(Boolean)
    let best: AssistantAnswer | null = null
    let bestScore = 0

    for (const { answer, keys } of answers) {
      const score = keys.reduce((total, key) => {
        if (key.singleWord) {
          if (!words.includes(key.text)) return total
          return total + (key.text.length > 5 ? 2 : 1)
        }

        if (!normalized.includes(key.text)) return total
        return total + key.wordCount * 2
      }, 0)

      if (score > bestScore) {
        bestScore = score
        best = answer
      }
    }

    if (best) {
      return fillTime(best.text[currentLanguage] || best.text.en)
    }
    return fillTime(assistantFallback[currentLanguage] || assistantFallback.en)
  }

  // Only show the edge fades when the suggestion row can actually scroll,
  // and drop the one on the side the user has already reached.
  function updatePromptsScrollState(): void {
    if (!promptsScroll || !promptsTrack) return

    const maxScroll = promptsTrack.scrollWidth - promptsTrack.clientWidth
    const scrollLeft = promptsTrack.scrollLeft

    promptsScroll.classList.toggle('is-overflowing', maxScroll > 1)
    promptsScroll.classList.toggle('is-scrolled', scrollLeft > 1)
    promptsScroll.classList.toggle(
      'is-at-end',
      maxScroll <= 1 || scrollLeft >= maxScroll - 1
    )
  }

  function setQuestionError(message: string | null): void {
    if (!consoleInput) return

    if (consoleError) consoleError.textContent = message ?? ''

    if (message) {
      consoleInput.setAttribute('aria-invalid', 'true')
      consoleInput.setAttribute('aria-describedby', 'ask-error')
      consoleInput.focus({ preventScroll: true })
      return
    }

    consoleInput.setAttribute('aria-invalid', 'false')
    consoleInput.removeAttribute('aria-describedby')
  }

  function appendMessage(
    role: 'user' | 'bot',
    text: string
  ): HTMLParagraphElement {
    const wrapper = document.createElement('div')
    wrapper.className = `message message-${role}`

    const label = document.createElement('span')
    label.className = 'message-label'
    label.textContent = role === 'user' ? strings.you : 'Joel.ai'

    const bubble = document.createElement('p')
    bubble.textContent = text

    wrapper.append(label, bubble)
    consoleLog?.append(wrapper)
    if (consoleLog) consoleLog.scrollTop = consoleLog.scrollHeight

    return bubble
  }

  function typeText(element: HTMLElement, text: string): Promise<void> {
    if (prefersReduced) {
      element.textContent = text
      element.classList.remove('is-typing')
      return Promise.resolve()
    }

    return new Promise((resolve) => {
      let index = 0
      const step = Math.max(1, Math.ceil(text.length / 130))

      element.classList.add('is-typing')

      const timer = window.setInterval(() => {
        index = Math.min(text.length, index + step)
        element.textContent = text.slice(0, index)
        if (consoleLog) consoleLog.scrollTop = consoleLog.scrollHeight

        if (index >= text.length) {
          window.clearInterval(timer)
          element.classList.remove('is-typing')
          resolve()
        }
      }, 18)
    })
  }

  let consoleBusy = false

  function setConsoleBusy(state: boolean): void {
    consoleBusy = state
    if (consoleInput) consoleInput.disabled = state
    const submit = consoleForm?.querySelector<HTMLButtonElement>(
      'button[type="submit"]'
    )
    if (submit) submit.disabled = state
    promptButtons.forEach((button) => {
      button.disabled = state
    })
  }

  async function askConsole(question: string): Promise<void> {
    const clean = String(question || '').trim()
    if (!clean || consoleBusy || !consoleForm || !consoleInput || !consoleLog) {
      return
    }

    setConsoleBusy(true)
    appendMessage('user', clean)
    consoleInput.value = ''

    const bubble = appendMessage('bot', '')
    bubble.classList.add('is-typing')

    let answer: string
    try {
      answer = await getAnswer(clean)
    } catch {
      answer =
        currentLanguage === 'es'
          ? 'No pude cargar el asistente. Inténtalo de nuevo.'
          : "I couldn't load the assistant. Please try again."
    }

    await new Promise<void>((resolve) => window.setTimeout(resolve, 380))
    await typeText(bubble, answer)

    if (consoleLive) consoleLive.textContent = `Joel.ai: ${answer}`

    setConsoleBusy(false)
    consoleInput.focus({ preventScroll: true })
  }

  if (!consoleForm || !consoleInput) return

  if (promptsScroll && promptsTrack) {
    updatePromptsScrollState()
    promptsTrack.addEventListener('scroll', updatePromptsScrollState, {
      passive: true
    })
    window.addEventListener('resize', updatePromptsScrollState)
    document.fonts.ready.then(updatePromptsScrollState).catch(() => {})
  }

  const consoleRoot = consoleForm.closest<HTMLElement>('.console')
  const warmAssistant = (): void => {
    loadAssistant().catch(() => {})
  }

  if (consoleRoot) {
    consoleRoot.addEventListener('pointerenter', warmAssistant, { once: true })
    consoleRoot.addEventListener('focusin', warmAssistant, { once: true })
  }

  consoleForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const clean = consoleInput.value.trim()
    if (!clean) {
      setQuestionError(strings.required)
      return
    }

    if (clean.length > MAX_QUESTION_LENGTH) {
      setQuestionError(strings.long)
      return
    }

    setQuestionError(null)
    askConsole(clean)
  })

  consoleInput.addEventListener('input', () => {
    if (consoleInput.getAttribute('aria-invalid') === 'true') {
      setQuestionError(null)
    }
  })

  promptButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const question =
        (currentLanguage === 'es'
          ? button.dataset.promptEs
          : button.dataset.promptEn) ||
        button.textContent ||
        ''
      setQuestionError(null)
      askConsole(question)
    })
  })
}
