"use client"

import { InputGroup, InputGroupButton, InputGroupTextarea } from "@workspace/ui/components/input-group"
import { CornerDownLeftIcon, SquareIcon } from "lucide-react"
import { BlinkingCursor } from "@/components/chatbot/blinking-cursor"
import type { getClasses } from "@/components/chatbot/chatbot-ui.theme"
import { usePromptCarousel } from "@/components/chatbot/use-prompt-carousel"

type ChatbotClasses = ReturnType<typeof getClasses>

type ThemedPromptInputProps = {
  classes: ChatbotClasses
  hasMessages: boolean
  showCarousel: boolean
  isPromptCarouselEnabled: boolean
  isPromptActive: boolean
  prompts: string[]
  input: string
  isLoading: boolean
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
  onPromptInteract: () => void
  onSubmitText: (text: string) => Promise<void>
  onInputChange: (value: string) => void
  onInputFocus: () => void
  onInputBlur: () => void
}

export function ThemedPromptInput({
  classes,
  hasMessages,
  showCarousel,
  isPromptCarouselEnabled,
  isPromptActive,
  prompts,
  input,
  isLoading,
  textareaRef,
  onPromptInteract,
  onSubmitText,
  onInputChange,
  onInputFocus,
  onInputBlur,
}: ThemedPromptInputProps) {
  const suggestion = usePromptCarousel(prompts, isPromptCarouselEnabled)

  return (
    <div
      className={`focus-within:ring-2 focus-within:ring-ring ${hasMessages ? classes.promptShellActive : classes.promptShellInitial}`}
    >
      <form
        className="[&_[data-slot=input-group]]:!bg-transparent [&_[data-slot=input-group]]:dark:!bg-transparent [&_[data-slot=input-group]]:!shadow-none [&_[data-slot=input-group]]:border-transparent [&_[data-slot=input-group]]:backdrop-blur-none [&_[data-slot=input-group]]:has-[[data-slot=input-group-control]:focus-visible]:border-transparent [&_[data-slot=input-group]]:has-[[data-slot=input-group-control]:focus-visible]:ring-0 [&_[data-slot=input-group-control]]:!bg-transparent [&_[data-slot=input-group-control]]:dark:!bg-transparent [&_[data-slot=input-group-control]]:!font-mono [&_[data-slot=input-group-control]]:focus-visible:border-transparent [&_[data-slot=input-group-control]]:focus-visible:ring-0 [&_[data-slot=input-group-control]]:focus:outline-none [&_[data-slot=button]]:!font-mono [&_textarea]:!bg-transparent [&_textarea]:dark:!bg-transparent [&_textarea]:!font-mono [&_button]:!font-mono"
        onClick={onPromptInteract}
        onSubmit={async (event) => {
          event.preventDefault()
          await onSubmitText(input)
        }}
      >
        <InputGroup className="overflow-hidden">
          <div className="relative min-w-0 flex-1">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 font-mono ${classes.promptGlyph}`}
            >
              &gt;_
            </span>
            {showCarousel && !isPromptActive && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-10 right-1 z-10 flex items-center font-mono text-sm ${classes.placeholderText}`}
              >
                <span className="hidden sm:inline truncate">Try: &quot;{suggestion}&quot;</span>
                <span className="sm:hidden truncate">Ask about Ben&apos;s work</span>
                <BlinkingCursor className={`ml-2 shrink-0 ${classes.placeholderCaret}`} />
              </div>
            )}
            <InputGroupTextarea
              className={`field-sizing-content max-h-48 min-h-16 ${
                hasMessages ? classes.textarea : classes.initialTextarea
              }`}
              name="message"
              aria-label="Ask about Ben’s work"
              onBlur={onInputBlur}
              onChange={(event) => onInputChange(event.currentTarget.value)}
              onFocus={onInputFocus}
              onKeyDown={(event) => {
                if (
                  event.key !== "Enter" ||
                  event.shiftKey ||
                  event.nativeEvent.isComposing ||
                  event.keyCode === 229
                ) {
                  return
                }

                event.preventDefault()
                if (input.trim() && !isLoading) {
                  event.currentTarget.form?.requestSubmit()
                }
              }}
              placeholder=""
              ref={textareaRef}
              value={input}
            />
          </div>
          <InputGroupButton
            aria-label={isLoading ? "Stop" : "Submit"}
            className={hasMessages ? classes.submit : classes.initialSubmit}
            disabled={!input.trim()}
            size="icon-sm"
            type={isLoading ? "button" : "submit"}
            variant="default"
          >
            {isLoading ? <SquareIcon className="size-4" /> : <CornerDownLeftIcon className="size-4" />}
          </InputGroupButton>
        </InputGroup>
      </form>
    </div>
  )
}

export default ThemedPromptInput
