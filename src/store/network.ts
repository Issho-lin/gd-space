/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-18 16:05:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type NetworkState = {
  network: 'private' | 'public'
  setNetwork: (payload: 'private' | 'public') => void
}

export const useNetworkStore = create<NetworkState>()(
  devtools(
    immer((set) => ({
      network: 'public',
      setNetwork: (payload: 'private' | 'public') => {
        set({ network: payload })
      },
    })),
  ),
)
