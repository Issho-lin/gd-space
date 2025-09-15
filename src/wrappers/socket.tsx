/*
 * @Author: linqibin
 * @Date: 2023-08-03 08:51:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 17:29:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WebSocket } from '@/components'
import host from '@/api/host'
import { useCallback } from 'react'
// import { isJSON } from '@/utils/tool'
import { notification } from 'antd'
import { useUserStore } from '@store/user'
import MessageWrapper from './message'
import EmapSocket from './emap'
import NotificationIcon from '@/components/icon/notification'
import alarmSound from '@/assets/audio/alarmSound.mp3'
import Audio from '@/utils/audio'

const Socket: React.FC<{ children: React.ReactNode }> = (props) => {
  const userId = useUserStore((state) => state.userId)
  const [api, contextHolder] = notification.useNotification()

  const onSocketMessage = useCallback(
    (e) => {
      const { type, msg } = e

      console.log(type, msg)

      if (type !== 'operation') {
        return
      }
      // if (!isJSON(msg)) {
      //   return
      // }
      const { notifyTerminal, displayMethod, notifyContent } = msg
      if (+notifyTerminal !== 1) {
        return
      }
      Audio.play(alarmSound)
      if (+displayMethod === 2) {
        api.info({
          message: '通知',
          description: notifyContent,
          icon: <NotificationIcon />,
        })
      } else if (+displayMethod === 1) {
        api.info({
          message: '通知',
          description: notifyContent,
          duration: 3,
          placement: 'bottomRight',
          icon: <NotificationIcon />,
        })
      }
    },
    [api],
  )

  const onSocketOpen = useCallback((ws: WebSocket) => {
    console.log('socket open', ws)
  }, [])

  return (
    <MessageWrapper>
      {props.children}
      {!!userId && (
        <WebSocket
          url={`${host.ws}://${host.target}/operationSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
      <EmapSocket />
      {contextHolder}
    </MessageWrapper>
  )
}
export default Socket
