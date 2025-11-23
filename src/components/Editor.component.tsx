import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import {
     Bold,
     Italic,
     Strikethrough,
     Code,
     List,
     ListOrdered,
     Quote,
     Undo,
     Redo,
     Image as ImageIcon
} from "lucide-react";

type TiptapEditorProps = {
     content?: string;
     onChange?: (content: string) => void;
};

const TiptapEditor: React.FC<TiptapEditorProps> = ({ content = "", onChange }) => {
     const editor = useEditor({
          extensions: [
               StarterKit.configure({
                    heading: {
                         levels: [1, 2, 3],
                    },
               }),
               Image.configure({
                    HTMLAttributes: {
                         class: "rounded-lg max-w-full h-auto",
                    },
               }),
               Placeholder.configure({
                    placeholder: "Start writing here...",
               }),
          ],
          content,
          onUpdate: ({ editor }) => {
               onChange?.(editor.getHTML());
          },
     });

     if (!editor) {
          return null;
     }

     const addImage = () => {
          const url = window.prompt("Enter image URL:");
          if (url) {
               editor.chain().focus().setImage({ src: url }).run();
          }
     };

     return (
          <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-200">
               {/* Menu Bar */}
               <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 pb-3 mb-4">
                    {/* Text Formatting */}
                    <div className="flex items-center border-r border-gray-200 pr-3 mr-3">
                         <button
                              onClick={() => editor.chain().focus().toggleBold().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("bold") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Bold"
                         >
                              <Bold size={18} />
                         </button>
                         <button
                              onClick={() => editor.chain().focus().toggleItalic().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("italic") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Italic"
                         >
                              <Italic size={18} />
                         </button>
                         <button
                              onClick={() => editor.chain().focus().toggleStrike().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("strike") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Strikethrough"
                         >
                              <Strikethrough size={18} />
                         </button>
                    </div>

                    {/* Headings */}
                    <div className="flex items-center border-r border-gray-200 pr-3 mr-3">
                         <select
                              value={
                                   editor.isActive("heading", { level: 1 }) ? "h1" :
                                        editor.isActive("heading", { level: 2 }) ? "h2" :
                                             editor.isActive("heading", { level: 3 }) ? "h3" : "paragraph"
                              }
                              onChange={(e) => {
                                   const value = e.target.value;
                                   if (value === "paragraph") {
                                        editor.chain().focus().setParagraph().run();
                                   } else if (value === "h1") {
                                        editor.chain().focus().toggleHeading({ level: 1 }).run();
                                   } else if (value === "h2") {
                                        editor.chain().focus().toggleHeading({ level: 2 }).run();
                                   } else if (value === "h3") {
                                        editor.chain().focus().toggleHeading({ level: 3 }).run();
                                   }
                              }}
                              className="p-1.5 text-sm border border-gray-300 rounded bg-white text-gray-700"
                         >
                              <option value="paragraph">Paragraph</option>
                              <option value="h1">Heading 1</option>
                              <option value="h2">Heading 2</option>
                              <option value="h3">Heading 3</option>
                         </select>
                    </div>

                    {/* Lists */}
                    <div className="flex items-center border-r border-gray-200 pr-3 mr-3">
                         <button
                              onClick={() => editor.chain().focus().toggleBulletList().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("bulletList") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Bullet List"
                         >
                              <List size={18} />
                         </button>
                         <button
                              onClick={() => editor.chain().focus().toggleOrderedList().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("orderedList") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Numbered List"
                         >
                              <ListOrdered size={18} />
                         </button>
                    </div>

                    {/* Blockquote */}
                    <div className="flex items-center border-r border-gray-200 pr-3 mr-3">
                         <button
                              onClick={() => editor.chain().focus().toggleBlockquote().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("blockquote") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Blockquote"
                         >
                              <Quote size={18} />
                         </button>
                    </div>

                    {/* Code */}
                    <div className="flex items-center border-r border-gray-200 pr-3 mr-3">
                         <button
                              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                              className={`p-2 rounded hover:bg-gray-100 ${editor.isActive("codeBlock") ? "bg-gray-200 text-gray-900" : "text-gray-600"
                                   }`}
                              title="Code Block"
                         >
                              <Code size={18} />
                         </button>
                    </div>

                    {/* Image */}
                    <div className="flex items-center border-r border-gray-200 pr-3 mr-3">
                         <button
                              onClick={addImage}
                              className="p-2 rounded hover:bg-gray-100 text-gray-600"
                              title="Add Image"
                         >
                              <ImageIcon size={18} />
                         </button>
                    </div>

                    {/* History */}
                    <div className="flex items-center">
                         <button
                              onClick={() => editor.chain().focus().undo().run()}
                              className="p-2 rounded hover:bg-gray-100 text-gray-600"
                              title="Undo"
                         >
                              <Undo size={18} />
                         </button>
                         <button
                              onClick={() => editor.chain().focus().redo().run()}
                              className="p-2 rounded hover:bg-gray-100 text-gray-600"
                              title="Redo"
                         >
                              <Redo size={18} />
                         </button>
                    </div>
               </div>

               {/* Editor Content */}
               <div className="prose prose-gray max-w-none">
                    <EditorContent
                         editor={editor}
                         className="min-h-[500px] px-1 focus:outline-none"
                    />
               </div>
          </div>
     );
};

export default TiptapEditor;