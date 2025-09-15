/*
 * @Author: linqibin
 * @Date: 2023-08-03 08:51:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 11:49:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WebSocket } from '@/components'
import host from '@/api/host'
import { useCallback } from 'react'
import { useUserStore } from '@store/user'

const DeviceSocket: React.FC<{ projectId?: number }> = ({ projectId }) => {
  const userId = useUserStore((state) => state.userId)

  const onSocketMessage = useCallback((e) => {
    const { msg } = e

    if (e.type !== 'deviceStatusNotice') {
      return
    }
    if (!msg.devId) {
      return
    }
    window.emapEmitter.emit('emap_device_status', msg)
  }, [])

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      console.log('socket open', ws)
      ws.send(`alarm3d-${projectId}`)
    },
    [projectId],
  )

  // useEffect(() => {
  //   setInterval(() => {
  //     onSocketMessage({
  //       type: 'deviceStatusNotice',
  //       msg: { devId: 722, deviceStatus: 1 },
  //     })
  //   }, 1000 * 5)
  // }, [onSocketMessage])

  return (
    <>
      {!!userId && !!projectId && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/3d/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </>
  )
}
export default DeviceSocket
