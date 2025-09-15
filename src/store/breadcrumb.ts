/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-22 14:33:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type BreadcrumbState = {
  breadcrumbs: string[]
  setBreadcrumbs: (payload: { resId: string; resName: string; parentName: string }) => void
}

export const useBreadcrumbStore = create<BreadcrumbState>()(
  devtools(
    persist(
      immer((set) => ({
        breadcrumbs: [],
        setBreadcrumbs: (payload) => {
          const breadcrumbs = [...payload.parentName.split('/'), payload.resName]
          set({ breadcrumbs })
        },
      })),
      {
        name: 'cache_breadcrumbs',
      },
    ),
  ),
)
