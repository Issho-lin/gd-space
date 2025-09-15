/*
 * @Author: linqibin
 * @Date: 2024-02-01 17:22:27
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-24 08:45:41
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WebSocket } from '@/components'
import host from '@/api/host'
import { useCallback, useEffect } from 'react'
import { useMessageStore } from '@store/message'
import { useUserResStore, useUserStore } from '@store/user'
// import { useModel } from 'umi'
const Socket: React.FC<{ children: React.ReactNode }> = (props) => {
  const userId = useUserStore((state) => state.userId)
  const { msgMenu } = useUserResStore()
  const {
    total,
    unReadTotal,
    setUnReadPages,
    setUnReadTotal,
    setTotal,
    setMessagePages,
    getUserMessagePages,
    messagePages,
    unReadPages,
  } = useMessageStore()

  useEffect(() => {
    if (!!msgMenu?.resUrl) {
      getUserMessagePages()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgMenu?.resUrl])

  const onSocketMessage = useCallback(
    (e) => {
      console.log('socket message', e)
      if (e.type !== 'websiteNotify') {
        return
      }
      try {
        const msg = JSON.parse(e.msg)
        setMessagePages([msg, ...messagePages])
        setTotal(total + 1)
        setUnReadPages([msg, ...unReadPages])
        setUnReadTotal(unReadTotal + 1)
      } catch (error) {}
    },
    [
      setMessagePages,
      messagePages,
      setTotal,
      total,
      setUnReadPages,
      unReadPages,
      setUnReadTotal,
      unReadTotal,
    ],
  )
  const onSocketOpen = useCallback((ws: WebSocket) => {
    console.log('socket open', ws)
  }, [])

  return (
    <>
      {props.children}
      {!!userId && !!msgMenu?.resUrl && (
        <WebSocket
          url={`${host.ws}://${host.target}/smsSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </>
  )
}
export default Socket
