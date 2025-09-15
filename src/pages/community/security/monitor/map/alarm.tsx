/*
 * @Author: linqibin
 * @Date: 2022-04-07 12:08:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:39:01
 * @Description: 告警
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
// import { notification } from 'antd'
import { useCallback, useEffect } from 'react'
import { Icon } from '@/components'
import Notification from './notification'
import dayjs from 'dayjs'
import { WebSocket } from '@/components'
import host from '@/api/host'
import styles from './alarm.module.less'
import { useApi, useAuth } from '@/hooks'

export const AlarmMarker: React.FC<{
  showWindow?: boolean
}> = ({ showWindow }) => {
  useEffect(() => {
    return () => {
      console.log('marker...')
    }
  }, [])
  return (
    <div className={styles['webcam-with-event']}>
      {showWindow && (
        <div className={styles['alarm-window']}>
          <h3 className={styles['event-name']}>【视频事件】</h3>
          <div className={styles.content}>检测到高空抛物</div>
          <div className={styles.time}>10:23:56</div>
        </div>
      )}
      <span className={styles.icon}>
        <Icon name="webcam" size={25} color="#3d93fd" />
      </span>
    </div>
  )
}

export const AlarmList: React.FC<{
  projectIds?: string
  onClick?: (devId: number) => void
}> = ({ projectIds, onClick }) => {
  const { userId } = useAuth()

  const { useMonitorRealTimeApi } = useApi('SecurityMonitor')
  const { fetchMapEvent } = useMonitorRealTimeApi()

  const notification = useCallback(
    (data) => {
      const { devId, eventDesc, eventTypeName, eventTime } = data
      Notification.open({
        key: `open${Date.now()}`,
        container: '#alarm-list',
        message: (
          <div className={styles['alarm-item-message']} onClick={() => onClick?.(devId)}>
            <span className={styles.content} title={eventDesc}>
              <span className={styles.name}>【{eventTypeName}】</span>
              <span>{eventDesc}</span>
            </span>
            <span className={styles.time}>{dayjs(eventTime).format('HH:mm:ss')}</span>
          </div>
        ),
      })
    },
    [onClick],
  )

  const onSocketMessage = useCallback(
    (evt) => {
      try {
        console.log(evt)
        const { type, msg } = evt
        if (type !== 'videoEvent') {
          return
        }
        const content = JSON.parse(msg)
        console.log(content)
        const { eventTypeName, eventDesc, eventTime, devId } = content
        notification({
          eventTypeName,
          eventDesc,
          eventTime,
          devId,
        })
      } catch (err) {}
    },
    [notification],
  )

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      ws.send(`videoEvent-${projectIds}`)
    },
    [projectIds],
  )

  useEffect(() => {
    ;(async () => {
      const res = await fetchMapEvent()
      if (!res) {
        return
      }
      res.reverse().forEach((item) => {
        const { eventTypeName, eventDesc, eventTime, devId } = item
        notification({
          eventTypeName,
          eventDesc,
          eventTime,
          devId,
        })
      })
    })()
  }, [fetchMapEvent, notification])

  useEffect(() => {
    return () => {
      Notification.destroy()
    }
  }, [])
  return (
    <>
      <div id="alarm-list" />
      {!!projectIds && !!userId && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </>
  )
}
