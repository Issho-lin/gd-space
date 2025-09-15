/*
 * @Author: linqibin
 * @Date: 2024-01-18 18:20:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 14:52:47
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type ModuleType = {
  id?: string
  url?: string
}

type ModuleState = {
  curModule: ModuleType
  hasSub: boolean
  setCurModule: (payload: ModuleType) => void
}

export const useModuleStore = create<ModuleState>()(
  devtools(
    persist(
      immer((set) => ({
        curModule: {},
        hasSub: false,
        setCurModule: (payload) => {
          set({
            curModule: payload,
            hasSub:
              payload.url !== '/home' &&
              !payload.url?.startsWith('/bi') &&
              payload.url !== '/message',
          })
        },
      })),
      {
        name: 'cache_module',
        partialize: (state) => state.curModule,
      },
    ),
  ),
)
