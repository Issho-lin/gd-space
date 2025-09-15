/*
 * @Author: liuyue
 * @Date: 2024-09-20 17:25:36
 * @LastEditors: liuyue
 * @LastEditTime: 2024-09-20 19:09:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { enableMapSet } from 'immer'
import { LicenseApi } from '@api'

type SystemState = {
  systemInfo: LicenseApi.ReqSystemConfiguration | null
  setSystemInfo: (payload: LicenseApi.ReqSystemConfiguration) => void
  getSystemInfo: () => Promise<LicenseApi.ReqSystemConfiguration>
}

enableMapSet()

export const useSystemStore = create<SystemState>()(
  devtools(
    immer((set, get) => ({
      systemInfo: null,
      setSystemInfo: (payload) => {
        set({ systemInfo: payload })
      },
      getSystemInfo: async () => {
        const res: any = await LicenseApi.getSystemConfiguration()
        if (res.data) {
          get().setSystemInfo(res.data)
        }
        return res.data
      },
    })),
  ),
)
