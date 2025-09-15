import { Message } from '@/api/operate'
import { useCallback, useState } from 'react'

export function useMsgTypeApi() {
  const [total, setTotal] = useState(0)
  const [msgTypeList, setMsgTypeList] = useState<Message.MsgTypeListType[]>([])
  // 消息类型分页查询
  const fetchMsgTypeList = useCallback(async (params: Message.MsgTypeListParams) => {
    try {
      const res = await Message.fetchMsgTypeListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setMsgTypeList(data.records)
      }
    } catch (error) {}
  }, [])
  //   消息类型新增
  const dispatchAddMsgType = useCallback(
    async (params: Message.AddMsgTypeParams, onSuccess?: () => void) => {
      try {
        const res = await Message.addMsgTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  //   消息类型编辑
  const dispatchUpdateMsgType = useCallback(
    async (params: Message.UpdateMsgTypeParams, onSuccess?: () => void) => {
      try {
        const res = await Message.updateMsgTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  // 消息类型删除
  const dispatchDeleteMsgType = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await Message.deleteMsgTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    msgTypeList,
    fetchMsgTypeList,
    dispatchAddMsgType,
    dispatchUpdateMsgType,
    dispatchDeleteMsgType,
  }
}
