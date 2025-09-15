import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { Common as CommonApi } from '@api'
import { buildMenuTree } from '@/utils/format'

const reconcile = (res: CommonApi.ResMenuType[], menuMap: any) => {
  for (const item of res) {
    if (item.resUrl) {
      if (item.grandId) {
        menuMap[item.resUrl] = {
          resId: item.resId,
          grandId: item.grandId,
        }
      } else {
        menuMap[item.resUrl] = item.resId
      }
    }
    if (Array.isArray(item.children) && item.children.length > 0) {
      reconcile(item.children, menuMap)
    }
  }
  return menuMap
}

type SubMenuState = {
  subMenu: CommonApi.ResMenuType[]
  subMenuMap: Record<string, any>
  setSubMenu: (payload: CommonApi.ResMenuType[]) => void
  getSubMenu: (params: { parentId: string }) => Promise<CommonApi.ResMenuType[]>
  openKeys: string[]
  setOpenKeys: (payload: string[]) => void
  collapsed: boolean
  setCollapsed: (payload?: boolean) => void
  updateCollapsed: () => void
}

export const useSubMenuStore = create<SubMenuState>()(
  devtools(
    persist(
      immer((set) => ({
        subMenu: [],
        subMenuMap: {},
        setSubMenu: (payload) => {
          set({ subMenu: payload })
        },
        getSubMenu: async (params) => {
          const res = await CommonApi.fetchSubResMenuApi(params)
          if (res.data) {
            const menu = buildMenuTree(res.data)
            set({ subMenu: menu, subMenuMap: reconcile(menu, {}) })
            return menu
          }
          return res.data
        },
        openKeys: [],
        setOpenKeys: (payload) => {
          set({ openKeys: payload })
        },
        collapsed: false,
        setCollapsed: (payload) => {
          set({ collapsed: payload })
        },
        updateCollapsed: () => {
          set((state) => ({ collapsed: !state.collapsed }))
        },
      })),
      {
        name: 'cache_subMenu',
        partialize: (state) => ({
          subMenuMap: state.subMenuMap,
          openKeys: state.openKeys,
          collapsed: state.collapsed,
        }),
      },
    ),
  ),
)
