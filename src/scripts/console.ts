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
  const promptButtons = $$<HTMLButtonElement>('[data-qa-prompt]')
  const strings = {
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

  function appendEntry(question: string): HTMLParagraphElement {
    const entry = document.createElement('article')
    entry.className = 'qa-entry'

    const questionEl = document.createElement('h3')
    questionEl.className = 'qa-question'
    questionEl.textContent = question

    const answerEl = document.createElement('p')
    answerEl.className = 'qa-answer'

    entry.append(questionEl, answerEl)
    consoleLog?.append(entry)
    if (consoleLog) consoleLog.scrollTop = consoleLog.scrollHeight
    return answerEl
  }

  function typeAnswer(
    element: HTMLParagraphElement,
    text: string
  ): Promise<void> {
    if (prefersReduced) {
      element.textContent = text
      if (consoleLog) consoleLog.scrollTop = consoleLog.scrollHeight
      return Promise.resolve()
    }

    element.classList.add('is-typing')

    return new Promise((resolve) => {
      window.setTimeout(() => {
        const duration = Math.min(2000, Math.max(700, text.length * 5.5))
        const startedAt = performance.now()

        const step = (now: number): void => {
          const progress = Math.min(1, (now - startedAt) / duration)
          element.textContent = text.slice(
            0,
            Math.floor(progress * text.length)
          )
          if (consoleLog) consoleLog.scrollTop = consoleLog.scrollHeight

          if (progress < 1) {
            window.requestAnimationFrame(step)
            return
          }

          element.textContent = text
          element.classList.remove('is-typing')
          resolve()
        }

        window.requestAnimationFrame(step)
      }, 160)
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
    consoleInput.value = ''

    const answerEl = appendEntry(clean)

    let answer: string
    try {
      answer = await getAnswer(clean)
    } catch {
      answer =
        currentLanguage === 'es'
          ? 'No pude cargar las respuestas. Inténtalo de nuevo.'
          : "I couldn't load the answers. Please try again."
    }

    if (consoleLive) consoleLive.textContent = answer
    await typeAnswer(answerEl, answer)

    setConsoleBusy(false)
    consoleInput.focus({ preventScroll: true })
  }

  if (!consoleForm || !consoleInput) return

  const consoleRoot = consoleForm.closest<HTMLElement>('.qa')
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
      const question = (button.textContent || '').replace(/\s+/g, ' ').trim()
      if (!question) return
      setQuestionError(null)
      askConsole(question)
    })
  })
}
