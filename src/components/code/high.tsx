/*
 * @Author: linqibin
 * @Date: 2022-12-12 11:30:41
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-04 09:34:12
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import CodeMirror from 'codemirror'
// base style
import 'codemirror/lib/codemirror.css'
// theme css
import 'codemirror/theme/blackboard.css'
// language
import 'codemirror/mode/vue/vue.js'
// 代码折叠
import 'codemirror/addon/fold/foldgutter.css'
import 'codemirror/addon/fold/foldcode.js'
import 'codemirror/addon/fold/foldgutter.js'
import 'codemirror/addon/fold/brace-fold.js'
import 'codemirror/addon/fold/comment-fold.js'
// 括号匹配
import 'codemirror/addon/edit/matchbrackets.js'

import './index.module.less'

import { useEffect, useRef } from 'react'

let editor: CodeMirror.EditorFromTextArea | null = null

interface IP {
  code: string
  isView: boolean
  visible?: boolean
  onChange?: (v: any) => void
  highLight?: string
}

const HighCode: React.FC<IP> = ({ code, isView, onChange, visible = true, highLight }) => {
  const codeRef = useRef<HTMLTextAreaElement | null>(null)
  useEffect(() => {
    if (!codeRef.current) {
      return
    }
    editor?.toTextArea()
    editor?.getWrapperElement().remove()
    editor = null
    editor = CodeMirror.fromTextArea(codeRef.current, {
      mode: 'text/javascript',
      lineNumbers: true,
      theme: 'blackboard',
      lineWrapping: true,
      foldGutter: true,
      gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
      matchBrackets: true,
      readOnly: isView,
    })
  }, [code, codeRef, isView])

  useEffect(() => {
    if (!codeRef.current) {
      return
    }
    if (!!highLight) {
      CodeMirror.defineMode('custom-js', function (config) {
        const jsMode = CodeMirror.getMode(config, 'javascript')

        return CodeMirror.overlayMode(jsMode, {
          token: function (stream) {
            if (stream.match(highLight)) {
              return 'custom-keyword'
            }
            stream.next() // 确保流前进
            return null
          },
        })
      })
      // 将 CodeMirror 编辑器内容恢复到原始的 <textarea> 元素
      editor?.toTextArea()
      // 从 DOM 中移除 CodeMirror 相关的 DOM 元素
      editor?.getWrapperElement().remove()
      // 清理引用
      editor = null

      editor = CodeMirror.fromTextArea(codeRef.current, {
        mode: 'custom-js',
        lineNumbers: true,
        theme: 'blackboard',
        lineWrapping: true,
        foldGutter: true,
        gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
        matchBrackets: true,
        readOnly: isView,
      })
    } else {
      editor?.toTextArea()
      editor?.getWrapperElement().remove()
      editor = null
      editor = CodeMirror.fromTextArea(codeRef.current, {
        mode: 'text/javascript',
        lineNumbers: true,
        theme: 'blackboard',
        lineWrapping: true,
        foldGutter: true,
        gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
        matchBrackets: true,
        readOnly: isView,
      })
    }
  }, [highLight, isView])

  useEffect(() => {
    if (!code) {
      return
    }
    editor?.setValue(code)
  }, [code])

  useEffect(() => {
    if (!editor) {
      return
    }
    editor.on('change', (ins) => {
      onChange?.(ins.getValue())
    })
  }, [onChange])

  return (
    <div
      style={{
        display: visible ? 'block' : 'none',
        height: visible ? 'fit-content' : '0',
        overflow: 'hidden',
      }}
    >
      <textarea id={'code'} ref={codeRef} />
    </div>
  )
}
export default HighCode
