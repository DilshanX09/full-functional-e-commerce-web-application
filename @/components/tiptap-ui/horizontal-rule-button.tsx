"use client"
import { Editor } from "@tiptap/react"
import { Button } from "../tiptap-ui-primitive/button"
import { HorizontalRuleIcon } from "../tiptap-icons/horizontal-rule-icon"

export const HorizontalRuleButton = ({ editor }: { editor: Editor | null }) => {

  const handleClick = () => {
    if (editor) {
      editor.chain().focus().setHorizontalRule().run()
      console.log("Inserted horizontal rule.")
    } else {
      console.warn("Editor instance is not available.")
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={editor ? !editor.can().setHorizontalRule() : true}
      data-tooltip="Horizontal Rule"
    >
      <HorizontalRuleIcon className="tiptap-button-icon" />
    </Button>
  )
}
