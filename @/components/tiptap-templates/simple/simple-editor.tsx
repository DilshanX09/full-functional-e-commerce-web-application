/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useEffect, useRef, useState } from "react"
import { EditorContent, EditorContext, useEditor, Editor } from "@tiptap/react"

// --- Tiptap Core Extensions ---
import { StarterKit } from "@tiptap/starter-kit"
import { Image } from "@tiptap/extension-image"
import { TaskItem, TaskList } from "@tiptap/extension-list"
import { TextAlign } from "@tiptap/extension-text-align"
import { Highlight } from "@tiptap/extension-highlight"
import { Subscript } from "@tiptap/extension-subscript"
import { Superscript } from "@tiptap/extension-superscript"
import { Selection } from "@tiptap/extensions"
import { HardBreak } from "@tiptap/extension-hard-break"

// --- UI Primitives ---
import { Button } from "../../tiptap-ui-primitive/button"
import { Spacer } from "../../tiptap-ui-primitive/spacer"
import {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
} from "../../tiptap-ui-primitive/toolbar"

// --- Tiptap Node ---
import { ImageUploadNode } from "../../tiptap-node/image-upload-node/image-upload-node-extension"
import { HorizontalRule } from "../../tiptap-node/horizontal-rule-node/horizontal-rule-node-extension"
import "../../tiptap-node/blockquote-node/blockquote-node.scss"
import "../../tiptap-node/code-block-node/code-block-node.scss"
import "../../tiptap-node/horizontal-rule-node/horizontal-rule-node.scss"
import "../../tiptap-node/list-node/list-node.scss"
import "../../tiptap-node/image-node/image-node.scss"
import "../../tiptap-node/heading-node/heading-node.scss"
import "../../tiptap-node/paragraph-node/paragraph-node.scss"

// --- Tiptap UI ---
import { HeadingDropdownMenu } from "../../tiptap-ui/heading-dropdown-menu"
import { ImageUploadButton } from "../../tiptap-ui/image-upload-button"
import { ListDropdownMenu } from "../../tiptap-ui/list-dropdown-menu"
import { BlockquoteButton } from "../../tiptap-ui/blockquote-button"
import { CodeBlockButton } from "../../tiptap-ui/code-block-button"
import {
  ColorHighlightPopoverContent,
} from "../../tiptap-ui/color-highlight-popover/color-highlight-popover"
import {
  LinkContent,
} from "../../tiptap-ui/link-popover"
import { MarkButton } from "../../tiptap-ui/mark-button"
import { TextAlignButton } from "../../tiptap-ui/text-align-button"

// --- Icons ---
import { HighlighterIcon } from "../../tiptap-icons/highlighter-icon"
import { LinkIcon } from "../../tiptap-icons/link-icon"

// --- Hooks ---
import { useIsBreakpoint } from "../../../hooks/use-is-breakpoint"
import { useWindowSize } from "../../../hooks/use-window-size"
import { useCursorVisibility } from "../../../hooks/use-cursor-visibility"

// --- Components ---

import { UndoRedoButton } from "../../tiptap-ui/undo-redo-button/undo-redo-button"
import { HorizontalRuleButton } from "../../tiptap-ui/horizontal-rule-button"
import { ArrowLeftIcon } from "../../tiptap-icons/arrow-left-icon"

// --- Lib ---
import { handleImageUpload, MAX_FILE_SIZE } from "../../../lib/tiptap-utils"

// --- Styles ---
import "../../tiptap-templates/simple/simple-editor.scss"

import content from "../../tiptap-templates/simple/data/content.json"

export interface EditorContentData {
  text: string;
  html: string;
  json: unknown;
  isEmpty: boolean;
  characterCount: number;
  wordCount: number;
}

export interface SimpleEditorProps {
  initialContent?: string;
  onContentChange?: (content: EditorContentData) => void;
  onEditorReady?: (editor: Editor | null) => void;
}


const MainToolbarContent = ({
  isMobile,
  editor,
}: {
  isMobile: boolean
  editor: Editor | null
}) => {
  return (
    <>
      <Spacer />

      <ToolbarGroup>
        <UndoRedoButton action="undo" />
        <UndoRedoButton action="redo" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <HeadingDropdownMenu levels={[1, 2, 3, 4]} portal={isMobile} />
        <ListDropdownMenu
          types={["bulletList", "orderedList", "taskList"]}
          portal={isMobile}
        />
        <BlockquoteButton />
        <CodeBlockButton />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type="bold" />
        <MarkButton type="italic" />
        <MarkButton type="strike" />
        <MarkButton type="code" />
        <MarkButton type="underline" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type="superscript" />
        <MarkButton type="subscript" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <TextAlignButton align="left" />
        <TextAlignButton align="center" />
        <TextAlignButton align="right" />
        <TextAlignButton align="justify" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <ImageUploadButton text="Add" />
        <HorizontalRuleButton editor={editor} />
      </ToolbarGroup>

      <Spacer />

      {isMobile && <ToolbarSeparator />}

    </>
  )
}

const MobileToolbarContent = ({
  type,
  onBack,
}: {
  type: "highlighter" | "link"
  onBack: () => void
}) => (
  <>
    <ToolbarGroup>
      <Button data-style="ghost" onClick={onBack}>
        <ArrowLeftIcon className="tiptap-button-icon" />
        {type === "highlighter" ? (
          <HighlighterIcon className="tiptap-button-icon" />
        ) : (
          <LinkIcon className="tiptap-button-icon" />
        )}
      </Button>
    </ToolbarGroup>

    <ToolbarSeparator />

    {type === "highlighter" ? (
      <ColorHighlightPopoverContent />
    ) : (
      <LinkContent />
    )}
  </>
)

const getContentData = (editor: Editor | null): EditorContentData => {
  if (!editor) {
    return {
      text: '',
      html: '',
      json: null,
      isEmpty: true,
      characterCount: 0,
      wordCount: 0,
    };
  }

  const text = editor.getText();
  const html = editor.getHTML();
  const json = editor.getJSON();
  const isEmpty = editor.isEmpty;
  const characterCount = editor.storage.characterCount?.characters() || 0;
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;

  return {
    text,
    html,
    json,
    isEmpty,
    characterCount,
    wordCount,
  };
};

export function SimpleEditor({
  initialContent,
  onContentChange,
  onEditorReady
}: SimpleEditorProps) {
  const isMobile = useIsBreakpoint()
  const { height } = useWindowSize()
  const [mobileView, setMobileView] = useState<"main" | "highlighter" | "link">(
    "main"
  )
  const toolbarRef = useRef<HTMLDivElement>(null)
  const editorRef = useRef<Editor | null>(null)

  const editor = useEditor({
    immediatelyRender: false,
    editorProps: {
      attributes: {
        autocomplete: "off",
        autocorrect: "off",
        autocapitalize: "off",
        "aria-label": "Main content area, start typing to enter text.",
        class: "simple-editor",
        spellcheck: "false",
      },
      handleKeyDown: (view, event) => {
        // Handle Shift+Enter for hard breaks (only inserts <br> tag)
        if (event.key === 'Enter' && event.shiftKey) {
          const { state, dispatch } = view;
          const { schema, tr } = state;

          // Insert a hard break node
          const hardBreak = schema.nodes.hardBreak.create();
          dispatch(tr.replaceSelectionWith(hardBreak).scrollIntoView());

          return true; // Prevent default behavior
        }

        return false; // Let other keys work normally
      },
      // Ensure transformPastedText doesn't strip spaces
      transformPastedText: (text) => {
        return text; // Return text as-is without modifications
      },
    },
    extensions: [
      StarterKit.configure({
        horizontalRule: false,
        hardBreak: false, // Disable default hardBreak to use custom one
        paragraph: {
          HTMLAttributes: {
            class: 'editor-paragraph',
          },
        },
        // Disable dropcursor to prevent issues
        dropcursor: {
          width: 2,
          class: 'ProseMirror-dropcursor',
        },
      }),
      // Configure HardBreak to only insert <br> tags
      HardBreak.extend({
        addKeyboardShortcuts() {
          return {
            'Shift-Enter': () => this.editor.commands.setHardBreak(),
          }
        },
        // Ensure proper parsing and rendering
        parseHTML() {
          return [
            { tag: 'br' },
          ]
        },
        renderHTML() {
          return ['br']
        },
      }),
      HorizontalRule,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight.configure({ multicolor: true }),
      Image,
      Superscript,
      Subscript,
      Selection,
      ImageUploadNode.configure({
        accept: "image/*",
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: handleImageUpload,
        onError: (error: unknown) => console.error("Upload failed:", error),
      }),
    ],
    content: initialContent || content,
    onUpdate: ({ editor }) => {
      if (onContentChange) {
        const contentData = getContentData(editor);
        onContentChange(contentData);
      }
    },
    onCreate: ({ editor }) => {
      editorRef.current = editor;
      if (onEditorReady) {
        onEditorReady(editor);
      }
      if (onContentChange) {
        const contentData = getContentData(editor);
        onContentChange(contentData);
      }
    },
  })

  const getContent = (): EditorContentData => {
    return getContentData(editor);
  };

  const setContent = (newContent: string) => {
    if (editor) {
      editor.commands.setContent(newContent);
    }
  };

  const clearContent = () => {
    if (editor) {
      editor.commands.clearContent();
    }
  };

  const insertContent = (contentToInsert: string) => {
    if (editor) {
      editor.commands.insertContent(contentToInsert);
    }
  };

  const rect = useCursorVisibility({
    editor,
    overlayHeight: toolbarRef.current?.getBoundingClientRect().height ?? 0,
  })

  useEffect(() => {
    if (!isMobile && mobileView !== "main") {
      setMobileView("main")
    }
  }, [isMobile, mobileView])

  useEffect(() => {
    if (editor && initialContent !== undefined) {
      editor.commands.setContent(initialContent);
    }
  }, [editor, initialContent])

  return (
    <div className="simple-editor-wrapper">
      <EditorContext.Provider value={{ editor }}>
        <Toolbar
          ref={toolbarRef}
          style={{
            ...(isMobile
              ? {
                bottom: `calc(100% - ${height - rect.y}px)`,
              }
              : {}),
          }}
        >
          {mobileView === "main" ? (
            <MainToolbarContent
              isMobile={isMobile}
              editor={editor}
            />
          ) : (
            <MobileToolbarContent
              type={mobileView === "highlighter" ? "highlighter" : "link"}
              onBack={() => setMobileView("main")}
            />
          )}
        </Toolbar>

        <EditorContent
          editor={editor}
          role="presentation"
          className="simple-editor-content"
        />
      </EditorContext.Provider>
    </div>
  )
}

export type { EditorContentData, SimpleEditorProps };
export { getContentData };