import { useEffect, useRef } from 'react'
import CodeMirror, { type EditorFromTextArea } from 'codemirror'
import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/blackboard.css'
import 'codemirror/mode/vue/vue.js'
import 'codemirror/addon/fold/foldgutter.css'
import 'codemirror/addon/fold/foldcode.js'
import 'codemirror/addon/fold/foldgutter.js'
import 'codemirror/addon/fold/brace-fold.js'
import 'codemirror/addon/fold/comment-fold.js'
import 'codemirror/addon/edit/matchbrackets.js'
import './index.module.less'

const Code = ({ code, isView, onChange, visible = true, id }) => {
  const codeRef = useRef(null)
  const editorRef = useRef<EditorFromTextArea | null>(null)

  useEffect(() => {
    if (!codeRef.current) return
    if (editorRef.current) return

    editorRef.current = CodeMirror.fromTextArea(codeRef.current, {
      mode: 'text/javascript',
      lineNumbers: true,
      theme: 'blackboard',
      lineWrapping: true,
      foldGutter: true,
      gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
      matchBrackets: true,
      readOnly: isView,
    })

    return () => {
      editorRef.current?.toTextArea()
      editorRef.current = null
    }
  }, [codeRef, isView])

  // useEffect(() => {
  //   if (code && editorRef.current) {
  //     editorRef.current.setValue(code)
  //   }
  // }, [code])

  useEffect(() => {
    if (!editorRef.current) return
    const handleChange = (ins) => {
      console.log(ins.getValue())
      onChange?.(ins.getValue())
    }
    editorRef.current.on('change', handleChange)

    return () => {
      editorRef.current?.off('change', handleChange)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (visible && editorRef.current) {
      if (editorRef.current?.getValue() !== code) {
        editorRef.current.setValue(code)
      }
      editorRef.current.refresh() // 刷新编辑器以确保其显示正确
      editorRef.current.focus() // 聚焦编辑器
    }
  }, [visible, code])

  return (
    <div
      style={{
        display: visible ? 'block' : 'none',
        height: visible ? 'fit-content' : '0',
        overflow: 'hidden',
      }}
    >
      <textarea id={id} ref={codeRef} autoFocus />
    </div>
  )
}

export default Code
