/*
 * @Author: linqibin
 * @Date: 2024-10-30 16:28:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 15:48:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type SplitScreenState = {
  splitCount: number
  setSplitCount: (payload: number) => void
  splitWidth: number
  splitHeight: number
  getSplitSize: () => number[]
  getFullSize: () => number[]
}

export const useSplitScreen = create<SplitScreenState>()(
  devtools(
    // persist(

    //   // {
    //   //   name: 'splitCount',
    //   // },
    // ),
    immer((set, get) => ({
      splitCount: 4,
      splitWidth: 741,
      splitHeight: 362.5,
      setSplitCount: (payload) => {
        set({ splitCount: payload })
        const state = get()
        state.getSplitSize()
      },
      getSplitSize: () => {
        const screen = document.querySelector('#split-screen-content .ant-row')
        const screenHeight = screen?.getBoundingClientRect().height ?? 713
        const splitCount = get().splitCount
        const row = Math.floor(Math.sqrt(splitCount))
        const splitScreen = document.querySelector('.split-screen')
        const splitWidth = splitScreen?.getBoundingClientRect().width ?? 1443
        let splitHeight = screenHeight / row - 2
        if (splitCount === 1) {
          splitHeight = Math.max(splitHeight, 711)
        } else if (splitCount === 4) {
          splitHeight = Math.max(splitHeight, 352.5)
        } else {
          splitHeight = Math.max(splitHeight, 235.7)
        }
        set({ splitWidth, splitHeight })
        return [splitWidth, splitHeight]
      },
      getFullSize: () => {
        const splitWidth = window.innerWidth
        const splitHeight = window.innerHeight
        set({ splitWidth, splitHeight })
        return [splitWidth, splitHeight]
      },
    })),
  ),
)
