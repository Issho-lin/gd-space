import { ToolsView, EdgeView } from '@antv/x6'
import { createRoot } from 'react-dom/client'
import { Dropdown, type MenuProps } from 'antd'
class ContextMenuTool extends ToolsView.ToolItem<EdgeView, ContextMenuToolOptions> {
  private timer: number | undefined
  private root = createRoot(this.container)
  private toggleContextMenu(visible: boolean, pos?: { x: number; y: number }) {
    document.removeEventListener('mousedown', this.onMouseDown)
    if (visible && pos) {
      this.root.render(
        <Dropdown
          open={true}
          trigger={['contextMenu']}
          getPopupContainer={this.options.popupContainer}
          align={{ offset: [pos.x, pos.y] }}
          menu={{ items: this.options.menu, onClick: this.options.onClick }}
        >
          <span />
        </Dropdown>,
      )
      document.addEventListener('mousedown', this.onMouseDown)
    } else {
      this.root.unmount()
      this.root = createRoot(this.container)
    }
  }
  private onMouseDown = () => {
    this.timer = window.setTimeout(() => {
      this.toggleContextMenu(false)
    }, 150)
  }
  private onContextMenu({ e }: { e: MouseEvent }) {
    if (this.timer) {
      clearTimeout(this.timer)
      this.timer = 0
    }
    this.toggleContextMenu(true, { x: e.clientX, y: e.clientY })
  }
  delegateEvents() {
    this.cellView.on('node:contextmenu', this.onContextMenu, this)
    return super.delegateEvents()
  }

  protected onRemove() {
    this.cellView.off('node:contextmenu', this.onContextMenu, this)
  }
}
export interface ContextMenuToolOptions extends ToolsView.ToolItem.Options {
  menu: MenuProps['items']
  onClick: (v: any) => void
  popupContainer: () => HTMLElement
}
ContextMenuTool.config({ tagName: 'div', isSVGElement: false })

export default ContextMenuTool
