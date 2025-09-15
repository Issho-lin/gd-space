/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-05 11:07:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Cookies from 'js-cookie'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type CounterState = {
  codever: string
  setCodever: (payload?: string) => void
}

export const useCodeverStore = create<CounterState>()(
  devtools(
    immer((set) => ({
      codever: Cookies.get('codever') ?? '',
      setCodever: (payload) => {
        set({ codever: payload })
        if (payload === 'false') {
          Cookies.remove('codever')
        } else {
          Cookies.set('codever', payload ?? '')
        }
      },
    })),
  ),
)
