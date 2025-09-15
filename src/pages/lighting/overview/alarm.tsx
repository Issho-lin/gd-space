import Title from './title'
import styles from './alarm.module.less'
import { useEffect, useMemo } from 'react'
import { Empty, WebSocket } from '@/components'
import { useApi, useAuth } from '@/hooks'
import host from '@/api/host'

const AlarmList: React.FC = () => {
  const {
    LightingOverview: { useDeviceAlarm },
  } = useApi('Lighting')
  const { fetchDeviceAlarm, deviceAlarm: data, setDeviceAlarm } = useDeviceAlarm()

  useEffect(() => {
    fetchDeviceAlarm()
  }, [fetchDeviceAlarm])

  const alarmData = useMemo<typeof data>(() => {
    const arr: any[] = []
    //10-100 每条0.5

    if (data.length <= 5 && data.length !== 0) {
      const copyNum = Math.ceil(10 / data.length)
      for (let i = 0; i < copyNum; i++) {
        arr.push(...data)
      }

      return arr
    } else if (data.length > 50 && data.length !== 0) {
      return [...data.slice(0, 50), ...data.slice(0, 50)]
    } else {
      return [...data, ...data]
    }
  }, [data])

  const speed = useMemo(() => {
    return 0.8 * alarmData.length
  }, [alarmData])

  const { userId } = useAuth()

  const onSocketOpen = (ws: WebSocket) => {
    // 后端喊我把项目id写死
    ws.send('effLightHomePageAlarmItem-${100912}')
  }

  const onSocketMessage = (evt: any) => {
    try {
      console.log(evt)
      const { type, msg } = evt
      console.log(type, msg)

      if (type !== 'effLightHomePageAlarmItem') {
        return
      }
      setDeviceAlarm((pre) => [...pre, JSON.parse(msg)])
    } catch (error) {}
  }

  return (
    <>
      <Title text="设备告警" />
      {data.length ? (
        <div className={styles.container}>
          <ul
            className={styles.alarm}
            style={{
              animationDuration: `${speed}s`,
            }}
          >
            {alarmData.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <li key={`${item.id}_${index}`} className={styles['alarm-item']}>
                <div className={styles.left}>
                  <div className={styles.status}>{item.processName}</div>
                  <div className={styles.device}>
                    <span className={styles['device-name']}>{item.deviceName}</span>
                    <span className={styles['alarm-type']}>告警类型：{item.alarmName}</span>
                  </div>
                </div>
                <div className={styles.right}>
                  <div className={styles['alarm-content']} title={item.description}>
                    {item.description}
                  </div>
                  <div className={styles['alarm-time']}>{item.alarmTime}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <Empty style={{ height: '100%' }} />
      )}
      <WebSocket
        url={`${host.ws}://${host.target}/webSocket/${userId}`}
        onMessage={onSocketMessage}
        onOpen={onSocketOpen}
      />
    </>
  )
}
export default AlarmList
