import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { cloneDeep } from 'lodash-es'
type ScreenNodeState = {
  nodes: []
  addNode: (node: HTMLElement) => void
  delNode: () => void
}

export const useScreenNodeStore = create<ScreenNodeState>()(
  devtools(
    immer((set, get) => ({
      nodes: [],
      addNode: (node) => {
        set(() => {
          const st = get().nodes
          const cloneSt = cloneDeep(st)
          cloneSt.push(node)
          return { nodes: cloneSt }
        })
      },
      delNode: () => {
        const st = get().nodes
        const cloneSt = cloneDeep(st)
        cloneSt.pop()
        set({ nodes: cloneSt })
      },
    })),
  ),
)
