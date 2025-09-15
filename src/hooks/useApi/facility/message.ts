import { useCallback, useState } from 'react'
import { Message } from '@/api/facility'
export function useUserMessageApi() {
  const [total, setTotal] = useState<number>(0)
  const [messagePages, setMessagePages] = useState<Message.ResMessage[]>([])
  const [unReadPages, setUnReadPages] = useState<Message.ResMessage[]>([])
  const [unReadTotal, setUnReadTotal] = useState<number>(0)
  /** 个人消息 分页 */
  const fetchClassesPages = useCallback(async () => {
    try {
      const res = await Message.getUserMessagePagesApi()
      const { code, data } = res
      if (code === 200) {
        setMessagePages(data)
        const unReadList = data.filter((item) => !item.isRead)
        setUnReadPages(unReadList)
        setTotal(data.length)
        setUnReadTotal(unReadList.length)
      }
    } catch (error) {}
  }, [])
  /** 个人消息 状态改变 */
  const dispatchMessageStatus = useCallback(async (id: number, onSuccess?: VoidFunction) => {
    try {
      const res = await Message.setUseReadApi(id)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  /** 全部已读 */
  const dispatchMessageAllRead = useCallback(async (onSuccess?: VoidFunction) => {
    try {
      const res = await Message.setUserAllReadApi()
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  return {
    total,
    messagePages,
    unReadTotal,
    unReadPages,
    setUnReadPages,
    setUnReadTotal,
    setTotal,
    setMessagePages,
    fetchClassesPages,
    dispatchMessageStatus,
    dispatchMessageAllRead,
  }
}
