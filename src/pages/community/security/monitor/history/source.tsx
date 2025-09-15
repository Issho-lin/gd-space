/*
 * @Author: linqibin
 * @Date: 2022-04-18 16:42:58
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 16:59:27
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal } from '@/components'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import VideoPlayer from '../history/video'
import EzuikitPlayer from '../history/ezuikit'
import styles from './source.module.less'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  deviceName?: string
  time?: string
  devId: number
}

const HistoryVideo: React.FC<PropsType> = ({ visible, deviceName, onCancel, devId }) => {
  const { useAliyunLocalApi, useStopVideoApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLocal } = useAliyunLocalApi()
  const { stopLocalVideo } = useStopVideoApi()

  const [vodUrl, setVodUrl] = useState('')
  const [videoPlayPlugin, setVideoPlayPlugin] = useState(1)
  const [productCode, setProductCode] = useState('')
  const [date, setDate] = useState<any>(null)
  const [show, setShow] = useState(false)

  const streamId = useRef<string>('')

  const beginTime = useMemo(() => {
    if (!date) {
      return ''
    }
    return dayjs(date).format('YYYY-MM-DD') + ' 00:00:00'
  }, [date])

  const endTime = useMemo(() => {
    if (!date) {
      return ''
    }
    return dayjs(date).format('YYYY-MM-DD') + ' 23:59:59'
  }, [date])

  // 获取历史视频资源
  const fetchVideoSource = useCallback(
    async ({ begin, end }) => {
      if (!devId || !begin || !end) {
        return
      }
      if (streamId.current) {
        await stopLocalVideo({ devId, streamId: streamId.current })
      }
      const res = await fetchAliyunVideoLocal({
        devId,
        beginTime: begin,
        endTime: end,
      })

      if (res) {
        setProductCode(res.productCode)
        setShow(true)
        setVideoPlayPlugin(res.videoPlayPlugin)
        streamId.current = res.streamId
        setVodUrl('')
        setTimeout(() => {
          setVodUrl(res.vodUrl)
        }, 300)
      } else {
        // setShow(false)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [devId],
  )
  // 超时重载
  const onOvertime = useCallback(
    (str) => {
      fetchVideoSource({
        begin: str,
        end: endTime,
      })
    },
    [endTime, fetchVideoSource],
  )

  useEffect(() => {
    if (!visible) {
      setVodUrl('')
      setDate(dayjs().subtract(1, 'day'))
      if (streamId.current) {
        stopLocalVideo({ devId, streamId: streamId.current })
        streamId.current = ''
      }
    } else {
      fetchVideoSource({
        begin: beginTime,
        end: endTime,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beginTime, devId, endTime, visible])

  // const [mounted, setMounted] = useState(false)

  // useEffect(() => {
  //   if (visible) {
  //     setMounted(true)
  //   } else {
  //     setTimeout(() => {
  //       setMounted(false)
  //     }, 1000)
  //   }
  // }, [visible])

  return (
    <Modal
      open={visible}
      wrapClassName="security-history-player-modal"
      title={
        <div className={styles.title}>
          <span className={styles['device-name']}>{deviceName}</span>
          <DatePicker style={{ width: 158 }} onChange={setDate} value={date} allowClear={false} />
        </div>
      }
      onCancel={() => {
        setShow(false)
        onCancel?.()
      }}
      footer={null}
      width={940}
      styles={{ header: { marginBottom: 0 } }}
    >
      {productCode === 'VIDEO_IOT_YING_SHI_YUN' ? (
        <EzuikitPlayer
          id={`history-video-${new Date().getTime()}`}
          source={vodUrl}
          beginTime={beginTime}
          endTime={endTime}
          onOvertime={onOvertime}
          visible={show}
          scale={true}
          devId={devId}
        />
      ) : (
        <VideoPlayer
          id={`history-video-${new Date().getTime()}`}
          source={vodUrl}
          beginTime={beginTime}
          endTime={endTime}
          onOvertime={onOvertime}
          visible={show}
          scale={true}
          videoPlayPlugin={videoPlayPlugin}
          productCode={productCode}
        />
      )}
    </Modal>
  )
}
export default HistoryVideo
