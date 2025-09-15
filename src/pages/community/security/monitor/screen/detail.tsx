/*
 * @Author: linqibin
 * @Date: 2022-04-02 09:58:14
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-08 15:57:25
 * @Description: 分屏监控-详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Icon, Modal } from '@/components'
import { DetailData } from './const'
import { useApi } from '@/hooks'
import Trace from './trace'
import styles from './detail.module.less'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  devId: number
  deviceName?: string
  getContainer?: () => HTMLElement
}

const Detail: React.FC<PropsType> = ({ visible, onCancel, devId, deviceName, getContainer }) => {
  const { useMonitorScreenApi } = useApi('SecurityMonitor')
  const { fetchVideoDevDetail, devDetail } = useMonitorScreenApi()

  const [showTrace, setShowTrace] = useState(false)
  const [eventTime, setEventTime] = useState('')

  const onTrace = useCallback((time) => {
    setEventTime(time)
    setShowTrace(true)
  }, [])

  useEffect(() => {
    if (!devId || !visible) {
      return
    }
    fetchVideoDevDetail({ devId })
  }, [devId, fetchVideoDevDetail, visible])

  useEffect(() => {
    if (!showTrace) {
      setEventTime('')
    }
  }, [showTrace])

  return (
    <>
      <Modal
        visible={visible}
        title="设备详情"
        footer={null}
        width={733}
        onCancel={onCancel}
        // zIndex={100000}
        // forceRender={false}
        getContainer={getContainer}
      >
        <div className={styles['device-info']}>
          {DetailData.map((item) => (
            <div key={item.key} className={styles['device-info-item']}>
              <label className={styles.label}>{item.label}：</label>
              <span className={styles.value}>{devDetail?.[item.key]}</span>
            </div>
          ))}
        </div>
        <div className={styles['device-event']}>
          <h3 className={styles['device-event-title']}>
            <Icon name="alarm" color="#F6B53A" size={16} />
            <span>设备告警事件</span>
          </h3>
          <ul>
            {devDetail?.event.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <li key={index} className={styles['device-event-item']}>
                <span className={styles['event-time']}>{item.eventTime}</span>
                <span className={styles['event-content']}>{item.eventTypeName}</span>
                <a className={styles['event-link']} onClick={() => onTrace?.(item.eventTime)}>
                  事件追溯
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Modal>
      <Trace
        visible={showTrace}
        onCancel={() => setShowTrace(false)}
        devId={devId}
        deviceName={deviceName}
        time={eventTime}
        getContainer={getContainer}
      />
    </>
  )
}
export default Detail
