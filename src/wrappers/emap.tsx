/*
 * @Author: linqibin
 * @Date: 2023-08-03 08:51:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 10:12:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WebSocket } from '@/components'
import host from '@/api/host'
import { useCallback } from 'react'
import { notification } from 'antd'
import { useUserStore } from '@store/user'
import NotificationIcon from '@/components/icon/notification'
import { Link } from 'react-router-dom'
import { useProjectStore } from '@store/projects'
import { EventEmitter } from '@/utils/events'
import alarmSound from '@/assets/audio/alarmSound.mp3'
import Audio from '@/utils/audio'

window.emapEmitter = new EventEmitter()

const EmapSocket: React.FC = () => {
  const userId = useUserStore((state) => state.userId)
  const projectIds = useProjectStore((state) => state.projectIds)
  const [api, contextHolder] = notification.useNotification()

  const onSocketMessage = useCallback(
    (e) => {
      const { msg } = e
      if (e.type !== 'intrusionAlarm' && e.type !== 'removeIntrusionAlarm') {
        return
      }
      if (!msg.devId) {
        return
      }
      window.emapEmitter.emit('emap_device_alarm', e)

      if (e.type === 'intrusionAlarm') {
        let params = `projectId=${msg.projectId}`
        if (msg.areaCode) {
          params += `&areaCode=${msg.areaCode}`
        }
        if (msg.buildingId) {
          params += `&buildId=${msg.buildingId}`
        }
        if (msg.floorId) {
          params += `&floorId=${msg.floorId}`
        }
        Audio.play(alarmSound)
        api.info({
          message: '通知',
          description: (
            <div>
              设备【{msg.deviceName}】发生【{msg.alarmTypeName}】，
              <Link to={`/community/electronic-map-check/all?${params}`}>前往查看</Link>
            </div>
          ),
          icon: <NotificationIcon />,
          placement: 'bottomRight',
          duration: 0,
        })
      }
    },
    [api],
  )

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      console.log('socket open', ws)
      ws.send(`intrusionAlarm-${projectIds.join(',')}`)
    },
    [projectIds],
  )

  // useEffect(() => {
  //   setInterval(() => {
  //     onSocketMessage({
  //       type: 'intrusionAlarm',
  //       msg: {
  //         devId: 722,
  //         deviceName: '慧能信息发布终端',
  //         alarmTypeName: '紧急告警'
  //       }
  //     })
  //   }, 10000)
  // }, [onSocketMessage])

  return (
    <>
      {!!userId && !!projectIds.length && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
      {contextHolder}
    </>
  )
}
export default EmapSocket
