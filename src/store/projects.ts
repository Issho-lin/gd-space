/*
 * @Author: linqibin
 * @Date: 2023-05-08 11:02:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-25 15:22:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { Common as CommonApi } from '@api'
import { enableMapSet } from 'immer'

type ProjectState = {
  projectList: { label: string; value: number; code: string }[]
  projectIds: number[]
  projectNames: string[]
  projectMap: Map<number, string>
  projectCount: number
  setProjectList: (payload: CommonApi.FetchOptionsType[]) => void
  getProjectList: () => Promise<CommonApi.FetchOptionsType[]>
}

enableMapSet()

export const useProjectStore = create<ProjectState>()(
  devtools(
    immer((set, get) => ({
      projectList: [],
      projectIds: [],
      projectNames: [],
      projectMap: new Map(),
      projectCount: 0,
      setProjectList: (payload: CommonApi.FetchOptionsType[]) => {
        const map = new Map()
        payload.forEach((item) => {
          map.set(item.id, item.name)
        })
        set({
          projectCount: payload.length,
          projectIds: payload.map((item) => item.id),
          projectNames: payload.map((item) => item.name),
          projectMap: map,
          projectList: payload.map((item) => ({
            label: item.name,
            value: item.id,
            code: item.code,
          })),
        })
      },
      getProjectList: async () => {
        const res = await CommonApi.fetchProjectOptionsApi()
        if (res.data) {
          get().setProjectList(res.data)
        }
        return res.data
      },
    })),
  ),
)
