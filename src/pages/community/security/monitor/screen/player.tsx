/*
 * @Author: linqibin
 * @Date: 2022-05-12 10:52:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:47:16
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useMemo, useRef, useState } from 'react'
import cx from 'classnames'
import VideoLive from './live'
import styles from './live.module.less'
import Detail from './detail'
import Snapshot from './snapshot'
import { Form } from '@/components'
import { dataUrlToFile } from '@/utils/file'
import { message } from 'antd'
import DeviceTable from './table'
import type { DeviceType } from '@/api/community/security/monitor'

type PropsType = {
  //   onDetail?: (id: string) => void
  onSnapshot?: (url: string, time: string) => void
  onPlayback?: () => void
  onCollect?: () => void
  onCancle?: () => void
  src?: string
  control?: boolean
  focus?: boolean
  id: string
  deviceName?: string
  projectName?: string
  deviceInfo: DeviceType
  onDeviceSelect?: (key: string, item: DeviceType) => void
  deviceList?: DeviceType[]
}

const VideoPlayer: React.FC<PropsType> = ({
  src,
  id,
  deviceName,
  deviceInfo,
  projectName,
  onDeviceSelect,
  deviceList,
  ...props
}) => {
  const contentRef = useRef<HTMLDivElement>(null)

  const [form] = Form.useForm()

  const [showDetail, setShowDetail] = useState(false)
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [shotImg, setShotImg] = useState('')
  const [eventImage, setEventImage] = useState<File>()
  const [eventTime, setEventTime] = useState('')
  const [showTable, setShowTable] = useState(false)

  const deviceData = useMemo(() => {
    return {
      deviceName: deviceInfo?.deviceName,
      deviceId: deviceInfo?.deviceId,
      spaceName: deviceInfo?.spaceName,
    }
  }, [deviceInfo?.deviceId, deviceInfo?.deviceName, deviceInfo?.spaceName])

  const onDetail = useCallback(() => {
    setShowDetail(true)
  }, [])

  const onSnapshot = useCallback((url: string, time: string) => {
    if (!url || url === 'data:,') {
      message.info('设备画面未成功加载，无法抓图')
      return
    }
    setShotImg(url)
    setShowSnapshot(true)
    setEventImage(dataUrlToFile(url, `${new Date().getTime()}.png`))
    setEventTime(time)
  }, [])

  const onChangeSource = useCallback(() => {
    setShowTable(true)
  }, [])

  return (
    <div
      ref={contentRef}
      id={`${id}-container`}
      className={cx(styles['video-container'], { [styles.ready]: !!src })}
    >
      <VideoLive
        {...props}
        // videoPlayPlugin={1}
        el={contentRef.current}
        src={src}
        id={id}
        deviceName={deviceName}
        onDetail={onDetail}
        onSnapshot={onSnapshot}
        onChangeSource={onChangeSource}
      />
      <Detail
        visible={showDetail}
        devId={deviceInfo?.devId}
        deviceName={deviceName}
        onCancel={() => setShowDetail(false)}
        // getContainer={() => document.getElementById(`${id}-container`) || document.body}
      />
      <Snapshot
        // id={id}
        form={form}
        visible={showSnapshot}
        url={shotImg}
        devId={deviceInfo?.devId}
        deviceData={deviceData}
        projectName={projectName}
        eventTime={eventTime}
        eventImage={eventImage}
        onSuccess={() => setShowSnapshot(false)}
        onCancel={() => setShowSnapshot(false)}
        // getContainer={() => document.getElementById(`${id}-container`) || document.body}
      />
      <DeviceTable
        visible={showTable}
        onCancel={() => setShowTable(false)}
        deviceList={deviceList || []}
        projectName={projectName}
        onRowClick={(row) => {
          onDeviceSelect?.(`all-${row.devId}`, row)
          setShowTable(false)
        }}
        // getContainer={() => document.getElementById(`${id}-container`) || document.body}
      />
    </div>
  )
}
export default VideoPlayer
