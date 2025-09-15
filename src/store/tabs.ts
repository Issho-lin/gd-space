/*
 * @Author: linqibin
 * @Date: 2024-01-22 11:52:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 11:58:53
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { Common as CommonApi } from '@/api'

type TabsState = {
    tabs: CommonApi.ResMenuType[]
    addTab: (payload: CommonApi.ResMenuType) => void
    removeTab: (payload: string) => void
    clearTabs: () => void
}

export const useTabsStore = create<TabsState>()(
  devtools(
    persist(
        immer((set, get) => ({
            tabs: [],
            addTab: (payload) => {
                const state = get()
                if (state.tabs.find(item => item.resId === payload.resId)) {
                    return
                }
                set({ tabs: [...state.tabs, payload] })
            },
            removeTab: (payload) => {
                set(state => ({
                    tabs: state.tabs.filter(item => item.resId !== payload)
                }))
            },
            clearTabs: () => {
                set({ tabs: [] })
            }
        })),
        {
            name: 'tabs'
        }
    )
  ),
)
