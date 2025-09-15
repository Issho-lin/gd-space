/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:49:26
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-19 10:55:11
 * @Description: 安防监控-历史视频
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import MainWithCard from '@/layouts/withCard'
import { SelectWithCache } from '@/components'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import VideoPlayer from './video'
import styles from './index.module.less'
import dayjs from 'dayjs'

const SecurityMonitorHistory: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useAliyunLocalApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLocal } = useAliyunLocalApi()
  const { useMonitorDeviceApi } = useApi('SecurityMonitor')
  const { fetchVideoEquipment, deviceList } = useMonitorDeviceApi()

  const [source, setSource] = useState('')
  const [duration, setDuration] = useState<string[]>([])
  const [projectId, setProjectId] = useState(0)
  const [devId, setDevId] = useState(0)

  const deviceOptions = useMemo(() => {
    return deviceList.map((item) => ({
      label: item.deviceName,
      value: item.devId,
    }))
  }, [deviceList])

  const handleChangeDuration = useCallback((e) => {
    if (!e) {
      setDuration([])
      return
    }
    setDuration(e.map((item: any) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')))
  }, [])

  const fetchVideoSource = useCallback(
    async ({ beginTime, endTime }) => {
      if (!beginTime || !endTime) {
        return
      }
      if (!devId) {
        return
      }
      const res = await fetchAliyunVideoLocal({
        devId,
        beginTime,
        endTime,
      })
      console.log(res)
      if (res) {
        // setSource('//player.alicdn.com/video/editor.mp4')
        setSource(res.vodUrl)
      }
    },
    [devId, fetchAliyunVideoLocal],
  )

  const onOvertime = useCallback(
    (str) => {
      fetchVideoSource({
        beginTime: str,
        endTime: duration[1],
      })
    },
    [duration, fetchVideoSource],
  )

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchVideoEquipment({ projectId })
  }, [fetchVideoEquipment, projectId])

  useEffect(() => {
    const [beginTime, endTime] = duration
    fetchVideoSource({
      beginTime,
      endTime,
    })
  }, [duration, fetchVideoSource])
  return (
    <MainWithCard content={<div className={styles['history-video']} />}>
      <div className={styles.form}>
        <SelectWithCache
          options={projectOptions}
          placeholder="选择项目"
          style={{ width: 177, marginRight: 8 }}
          onChange={setProjectId}
        />
        <SelectWithCache
          options={deviceOptions}
          placeholder="选择视频资源"
          style={{ width: 177, marginRight: 8 }}
          onChange={setDevId}
        />
        <DatePicker.RangePicker
          style={{ width: 400 }}
          placeholder={['回放开始时间', '回放结束时间']}
          onChange={handleChangeDuration}
          showTime
        />
      </div>
      <VideoPlayer
        id="history-video"
        videoPlayPlugin={1}
        source={source}
        height="calc(100% - 70px)"
        beginTime={duration?.[0]}
        endTime={duration?.[1]}
        onOvertime={onOvertime}
      />
    </MainWithCard>
  )
}
export default SecurityMonitorHistory
