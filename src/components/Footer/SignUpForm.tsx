import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { cx } from "../../util"
import * as css from "./SignUpForm.css"

export type SignUpFormProps = {
  /** The head over the form: "Palamedes news by email". */
  heading: ReactNode
  /** Shown until the page's script runs, and where there is no list yet. */
  closedNote?: ReactNode
  /**
   * Takes the address and answers with the line to show. Without it, the form is a placeholder:
   * it sends and stores nothing and says so (`messages.placeholder`).
   */
  onSignUp?: (email: string) => string | Promise<string>
  /** The words of the form, for a page in another language. */
  labels?: { field?: string; button?: string }
  messages?: { empty?: string; invalid?: string; placeholder?: string }
  className?: string
}

/**
 * A sign-up form for the footer's slot. Without script it shows the closed note only, as the
 * draft does; with script, a field, a button and a status line read out when it changes.
 */
export function SignUpForm({ heading, closedNote, onSignUp, labels = {}, messages = {}, className }: SignUpFormProps) {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState<{ text: string; error: boolean }>({ text: "", error: false })
  useEffect(() => setReady(true), [])

  const {
    empty = "Enter an email address first.",
    invalid = "That does not look like an email address.",
    placeholder = "Thanks for your interest. The list is not open yet, so nothing was saved.",
  } = messages

  // The line is emptied first, so that the same message is announced again.
  const say = (text: string, error: boolean) => {
    setMessage({ text: "", error })
    setTimeout(() => setMessage({ text, error }), 30)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const input = field.current
    if (!input) return
    const value = input.value.trim()
    const problem = !value ? empty : !input.checkValidity() ? invalid : ""
    if (problem) {
      say(problem, true)
      input.focus()
      return
    }
    input.value = ""
    say(onSignUp ? await onSignUp(value) : placeholder, false)
  }

  const clear = () => message.error && setMessage({ text: "", error: false })

  return (
    <div className={className}>
      <p className={css.head} id={`${id}-head`}>
        {heading}
      </p>
      {closedNote && !ready && <p className={css.closed}>{closedNote}</p>}
      <form aria-labelledby={`${id}-head`} noValidate hidden={!ready} onSubmit={submit}>
        <label className={css.label} htmlFor={`${id}-email`}>
          {labels.field ?? "Email address"}
        </label>
        <div className={css.row}>
          <input
            ref={field}
            className={css.field}
            type="email"
            id={`${id}-email`}
            name="email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="off"
            spellCheck={false}
            required
            aria-describedby={`${id}-msg`}
            aria-invalid={message.error || undefined}
            onInput={clear}
          />
          <button className={css.button} type="submit">
            {labels.button ?? "Sign up"}
          </button>
        </div>
        <p className={cx(css.message, message.error && css.error)} id={`${id}-msg`} role="status">
          {message.text}
        </p>
      </form>
    </div>
  )
}
