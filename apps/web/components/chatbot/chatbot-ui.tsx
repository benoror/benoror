"use client"

import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import dynamic from "next/dynamic"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "@/components/chatbot/chatbot-ui.theme"
import { useConversationUI } from "@/components/chatbot/use-conversation-ui"
import { useChatTransport } from "@/components/chatbot/use-chat-transport"
import { ThemedPromptInput } from "@/components/chatbot/themed-prompt-input"

const loadConversationPanel = () => import("@/components/chatbot/themed-conversation-panel")

const ThemedConversationPanel = dynamic(
  () => loadConversationPanel().then((module) => module.ThemedConversationPanel),
  { ssr: false },
)

// Placeholder prompts for the carousel
const examplePrompts = [
  "Summarize Ben's trajectory",
  "What's Ben's profile?",
  "What are Ben's skills & interests?",
  "Tell me about Ben's AI projects",
  "What companies has Ben worked for?",
  "What is Ben's education?",
  "Does Ben have a blog?",
  "What technologies does Ben use?",
  "Where can I find Ben's open-source projects?",
  "What's Ben's view on agentic workflows?",
]

export const OpenChat = createContext<() => void>(() => {})

export function ChatbotUI({ children }: { children: ReactNode }) {
  const { themeKind } = useAppTheme()
  const classes = useMemo(() => getClasses(themeKind), [themeKind])
  const rootRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const [input, setInput] = useState("")
  const { messages, isLoading, submitPromptText } = useChatTransport()
  const hasMessages = messages.length > 0
  const path = usePathname()
  const [docked, setDocked] = useState(true)
  const [requested, setRequested] = useState(false)
  const focusPromptTextarea = () => textareaRef.current?.focus({ preventScroll: true })
  const openChat = useCallback(() => {
    setRequested(true)
    focusPromptTextarea()
  }, [])

  // The resting prompt gets the hero's reserved bottom gutter. Anywhere else
  // only the header launcher is visible. Keep drafts and transport mounted.
  useEffect(() => {
    const home = Boolean(document.getElementById("top"))
    let y = window.scrollY
    const sync = () => {
      setDocked(!home || window.scrollY > 10 || window.innerHeight < 620)
      if (Math.abs(window.scrollY - y) > 12) {
        y = window.scrollY
        setRequested(false)
      }
    }
    sync()
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)
    return () => {
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)
    }
  }, [path])

  useEffect(() => {
    if (requested) focusPromptTextarea()
  }, [requested])

  const {
    uiMode,
    isPromptActive,
    showCarousel,
    setIsConversationOpen,
    handlePromptInteract,
    handleInputFocus,
    handleInputBlur,
  } = useConversationUI({
    hasMessages,
    input,
    rootElement: rootRef.current,
    focusTextarea: focusPromptTextarea,
  })
  const isExpanded = uiMode === "expanded"
  const isIdle = uiMode === "idle"
  const visible = !docked || requested || isExpanded
  const handleMinimize = useCallback(() => {
    setIsConversationOpen(false)
    setRequested(false)
    if (window.location.hash === "#chat") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search)
    }
    document.getElementById("chat-launcher")?.focus({ preventScroll: true })
  }, [setIsConversationOpen])

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash !== "#chat") return
      void loadConversationPanel()
      setIsConversationOpen(true)
      openChat()
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [openChat, setIsConversationOpen])
  const handlePromptFocus = useCallback(() => {
    void loadConversationPanel()
    handleInputFocus()
  }, [handleInputFocus])
  const handlePromptClick = useCallback(() => {
    void loadConversationPanel()
    handlePromptInteract()
  }, [handlePromptInteract])
  const handleSubmitText = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed) return

      // Clear immediately so the textarea resets as soon as user submits.
      setInput("")
      setIsConversationOpen(true)

      const didSubmit = await submitPromptText(trimmed)
      if (!didSubmit) return
    },
    [setIsConversationOpen, submitPromptText],
  )

  return (
    <OpenChat.Provider value={openChat}>
      {children}
      <div
        id="chat-prompt"
        ref={rootRef}
        hidden={!visible}
        className="fixed z-40 bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-4 mx-auto max-w-xl"
        onKeyDown={(event) => {
          if (event.key === "Escape") handleMinimize()
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setRequested(false)
        }}
      >
        {isExpanded ? (
          <ThemedConversationPanel
            classes={classes}
            isExpanded={isExpanded}
            messages={messages}
            isLoading={isLoading}
            onMinimize={handleMinimize}
          />
        ) : null}

        <ThemedPromptInput
          classes={classes}
          hasMessages={hasMessages}
          input={input}
          isLoading={isLoading}
          isPromptActive={isPromptActive}
          isPromptCarouselEnabled={visible && isIdle && !isPromptActive}
          onInputBlur={handleInputBlur}
          onInputChange={setInput}
          onInputFocus={handlePromptFocus}
          onPromptInteract={handlePromptClick}
          onSubmitText={handleSubmitText}
          textareaRef={textareaRef}
          showCarousel={showCarousel}
          prompts={examplePrompts}
        />
      </div>
    </OpenChat.Provider>
  )
}

export default ChatbotUI
