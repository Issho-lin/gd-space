/*
 * @Author: linqibin
 * @Date: 2022-04-26 16:01:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-12 10:15:52
 * @Description: 异常记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { Timeline, Empty } from 'antd'
import { useApi } from '@/hooks'
import { useEffect, useMemo } from 'react'
import { alarmLevelOption } from '../errorLog/const'
// import { history } from 'umi'
import styles from './exception.module.less'
import { useNavigate } from 'react-router-dom'

type ItemType = {
  level: string
  name: string
  deviceName: string
  time: string
  id: number
}

const Item: React.FC<{
  data: ItemType
}> = ({ data: { level, name, deviceName, time } }) => {
  const navigate = useNavigate()
  return (
    <div
      className={styles.item}
      onClick={() => {
        navigate('/community/building-error-log')
      }}
    >
      <h3 className={styles.title}>
        <span
          className={styles.status}
          style={{
            backgroundColor: alarmLevelOption[level || 1]?.color || 'transparent',
          }}
        >
          {alarmLevelOption[level || 1]?.label || '--'}
        </span>
        <span className={styles.name}>{name}</span>
      </h3>
      <div className={styles.desc}>{deviceName}</div>
      <div className={styles.time}>{time}</div>
    </div>
  )
}

const Exception: React.FC<{
  // data: ItemType[]
  projectId?: number
  width?: number | string
  height?: number | string
}> = ({ projectId, width, height }) => {
  const { useErrorLogPageAPi } = useApi('BuildingErrorLog')
  const { fetchErrorLogPage, errorLogPage } = useErrorLogPageAPi()

  const data = useMemo(() => {
    return errorLogPage.map((item: any) => ({
      id: item.id,
      level: item.alarmLevel,
      name: item.alarmText,
      deviceName: item.deviceName,
      time: item.alarmTime,
    }))
  }, [errorLogPage])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchErrorLogPage({
      pageNum: 1,
      pageSize: 10,
      systemProjectId: projectId,
    })
  }, [fetchErrorLogPage, projectId])
  return (
    <div className={styles.exception} style={{ width, height }}>
      <h3 className={styles.title}>
        {/* <Icon type="alarm" size={20} color="#F9A314" /> */}
        <span className={styles.icon}>
          <Icon name="exclaimpoint" color="#ffffff" />
        </span>
        <span className={styles.text}>异常记录</span>
      </h3>
      <div className={styles.list}>
        {!!data?.length ? (
          <Timeline>
            {data.map((item: any) => (
              <Timeline.Item key={item.id}>
                <Item data={item} />
              </Timeline.Item>
            ))}
          </Timeline>
        ) : (
          <Empty
            description="暂无异常记录"
            // style={{ marginTop: 10 }}
            imageStyle={{ transform: 'scale(0.8)' }}
          />
        )}
      </div>
    </div>
  )
}
export default Exception
