/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-05 11:07:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type CounterState = {
  count: number
  increase: (payload?: number) => void
  decrease: (payload?: number) => void
  syncIncrease: (payload?: number) => Promise<number>
}

export const useCounterStore = create<CounterState>()(
  devtools(
    immer((set, get) => ({
      count: 0,
      increase: (payload) => {
        set((state) => {
          if (!payload) {
            state.count++
          } else {
            state.count += payload
          }
        })
      },
      decrease: (payload) => {
        set((state) => {
          if (!payload) {
            state.count--
          } else {
            state.count -= payload
          }
        })
      },
      syncIncrease: async (payload) => {
        const res: number = await new Promise((resolve) => {
          setTimeout(() => {
            resolve(payload ?? 1)
          }, 1000)
        })
        set((state) => {
          state.count += res
        })
        return get().count
      },
    })),
  ),
)
