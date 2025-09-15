/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 17:36:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type StyleState = {
  buildstyle: string
  isNewStyle: boolean
  theme: string
  setTheme: (payload: string) => void
  changeTheme: () => void
}

export const useStyleStore = create<StyleState>()(
  devtools(
    persist(immer((set) => ({
      buildstyle: 'white',
      isNewStyle: true as boolean,
      theme: 'light',
      setTheme: (payload) => {
        set({ theme: payload })
      },
      changeTheme: () => {
        set(state => {
          if (state.theme === 'light') {
            return { theme: 'dark' }
          }
          return { theme: 'light' }
        })
      }
    })), {
      name: 'theme',
      partialize: state => ({ theme: state.theme })
    })
  ),
)
