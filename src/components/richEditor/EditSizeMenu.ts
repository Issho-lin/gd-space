import type { Node as SlateNode } from 'slate'
import { Transforms } from 'slate'
import type { IModalMenu, IDomEditor } from '@wangeditor/editor'
import { DomEditor, genModalInputElems, genModalButtonElems, t } from '@wangeditor/editor'
import type { Dom7Array, DOMElement } from './dom'
import $ from './dom'
import { genRandomStr } from './util'
import type { CustomVideoElement } from './custom-types'

/**
 * 生成唯一的 DOM ID
 */
function genDomID(): string {
  return genRandomStr('w-e-insert-custom-video')
}

class EditSizeMenu implements IModalMenu {
  readonly title = t('修改尺寸')
  readonly tag = 'button'
  readonly showModal = true // 点击 button 时显示 modal
  readonly modalWidth = 320
  private $content: Dom7Array | null = null
  private readonly widthInputId = genDomID()
  private readonly heightInputId = genDomID()
  private readonly buttonId = genDomID()

  private getSelectedAudioNode(editor: IDomEditor): SlateNode | null {
    return DomEditor.getSelectedNodeByType(editor, 'custom-video')
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getValue(_editor: IDomEditor): string | boolean {
    // 插入菜单，不需要 value
    return ''
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isActive(_editor: IDomEditor): boolean {
    // 任何时候，都不用激活 menu
    return false
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  exec(_editor: IDomEditor, _value: string | boolean) {
    // 点击菜单时，弹出 modal 之前，不需要执行其他代码
    // 此处空着即可
  }

  isDisabled(editor: IDomEditor): boolean {
    if (editor.selection === null) return true

    const customVideoNode = this.getSelectedAudioNode(editor)
    if (customVideoNode === null) {
      return true
    }
    return false
  }

  getModalPositionNode(editor: IDomEditor): SlateNode | null {
    return this.getSelectedAudioNode(editor)
  }

  getModalContentElem(editor: IDomEditor): DOMElement {
    const { widthInputId, heightInputId, buttonId } = this

    const [widthContainerElem, inputWidthElem] = genModalInputElems(t('宽度'), widthInputId, '300')
    const $inputWidth = $(inputWidthElem)
    const [heightContainerElem, inputHeightElem] = genModalInputElems(
      t('高度'),
      heightInputId,
      '54',
    )
    const $inputHeight = $(inputHeightElem)
    const [buttonContainerElem] = genModalButtonElems(buttonId, t('确定'))

    if (this.$content === null) {
      // 第一次渲染
      const $content = $('<div></div>')

      // 绑定事件（第一次渲染时绑定，不要重复绑定）
      $content.on('click', `#${buttonId}`, (e) => {
        e.preventDefault()
        const rawWidth = $content.find(`#${widthInputId}`).val().trim()
        const rawHeight = $content.find(`#${heightInputId}`).val().trim()
        const numberWidth = parseInt(rawWidth, 10)
        const numberHeight = parseInt(rawHeight, 10)
        const width = numberWidth ? numberWidth.toString() : '100%'
        const height = numberHeight ? numberHeight.toString() : 'auto'

        editor.restoreSelection()
        // 修改尺寸
        Transforms.setNodes(
          editor,
          // @ts-ignore
          { width, height },
          {
            match: (n) => DomEditor.checkNodeType(n, 'custom-video'),
          },
        )

        editor.hidePanelOrModal() // 隐藏 modal
      })

      this.$content = $content
    }

    const $content = this.$content

    // 先清空，再重新添加 DOM 内容
    $content.empty()
    $content.append(widthContainerElem)
    $content.append(heightContainerElem)
    $content.append(buttonContainerElem)

    const customVideoNode = this.getSelectedAudioNode(editor) as CustomVideoElement
    if (customVideoNode === null) return $content[0]

    // 初始化 input 值
    const { width = '100%', height = 'auto' } = customVideoNode
    $inputWidth.val(width)
    $inputHeight.val(height)
    setTimeout(() => {
      $inputWidth.focus()
    })

    return $content[0]
  }
}

export default EditSizeMenu
