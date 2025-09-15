/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 10:00:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Message as MessageApi } from '@/api/facility'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type MessageState = {
    total: number
    unReadTotal: number
    messagePages: MessageApi.ResMessage[]
    unReadPages: MessageApi.ResMessage[]
    getUserMessagePages: () => Promise<MessageApi.ResMessage[]>
    setTotal: (payload: number) => void
    setMessagePages: (payload: MessageApi.ResMessage[]) => void
    setUnReadTotal: (payload: number) => void
    setUnReadPages: (payload: MessageApi.ResMessage[]) => void
}

export const useMessageStore = create<MessageState>()(
  devtools(
    immer((set) => ({
        total: 0,
        unReadTotal: 0,
        messagePages: [],
        unReadPages: [],
        getUserMessagePages: async () => {
            const res = await MessageApi.getUserMessagePagesApi()
            const { data, code } = res
            if (code === 200 && data) {
                const unReadList = data.filter(item => !item.isRead)
                set({
                    messagePages: data,
                    unReadPages: unReadList,
                    total: data.length,
                    unReadTotal: unReadList.length
                })
            }
            return data
        },
        setTotal: (payload) => {
            set({ total: payload })
        },
        setMessagePages: (payload) => {
            set({ messagePages: payload })
        },
        setUnReadTotal: (payload) => {
            set({ unReadTotal: payload })
        },
        setUnReadPages: (payload) => {
            set({ unReadPages: payload })
        }
    }))
  ),
)
