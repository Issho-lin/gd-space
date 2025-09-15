/*
 * @Author: linqibin
 * @Date: 2022-04-06 08:38:29
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 14:29:35
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import dayjs from 'dayjs'
import { Back } from '@/components'
import VideoPlayer from '../history/video'
import { DatePicker, message } from 'antd'
import { useApi } from '@/hooks'
import Trace from './trace'
import styles from './back.module.less'
import Main from '@/layouts/main'

type PropsType = {
  onBack?: () => void
  devId: number
  deviceName?: string
}

const VideoBack: React.FC<PropsType> = ({ onBack, devId, deviceName }) => {
  const { useAliyunLocalApi, useStopVideoApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLocal, vodUrl, eventList, videoPlayPlugin } = useAliyunLocalApi()
  const { stopLocalVideo } = useStopVideoApi()

  const [begin, setBegin] = useState<any>(dayjs().subtract(24, 'hour'))
  const [end, setEnd] = useState<any>(dayjs())
  const [showTrace, setShowTrace] = useState(false)
  const [eventTime, setEventTime] = useState('')
  const [productCode, setProductCode] = useState('')
  const [show, setShow] = useState(false)

  const streamId = useRef<string>('')

  const beginTime = useMemo(() => {
    return dayjs(begin).format('YYYY-MM-DD HH:mm:ss')
  }, [begin])

  const endTime = useMemo(() => {
    return dayjs(end).format('YYYY-MM-DD HH:mm:ss')
  }, [end])

  const onTrace = useCallback((time) => {
    setEventTime(time)
    setShowTrace(true)
  }, [])

  const fetchVideoSource = useCallback(
    async ({ _begin, _end }) => {
      if (!devId || !_begin || !_end) {
        return
      }
      if (streamId.current) {
        await stopLocalVideo({ devId, streamId: streamId.current })
      }
      const res = await fetchAliyunVideoLocal({
        devId,
        beginTime: _begin,
        endTime: _end,
      })
      if (res) {
        setProductCode(res.productCode)
        setShow(true)
        streamId.current = res.streamId
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [devId],
  )

  const onOvertime = useCallback(
    (str) => {
      fetchVideoSource({
        _begin: str,
        _end: endTime,
      })
    },
    [endTime, fetchVideoSource],
  )

  useEffect(() => {
    if (!beginTime || !endTime) {
      return
    }
    if (!dayjs(beginTime).isBefore(dayjs(endTime))) {
      message.info('开始时间必须小于截止时间')
      return
    }
    fetchVideoSource({
      _begin: beginTime,
      _end: endTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beginTime, devId, endTime])

  useEffect(() => {
    if (!showTrace) {
      setEventTime('')
    }
  }, [showTrace])

  const handleBack = async () => {
    await stopLocalVideo({ devId, streamId: streamId.current })
    streamId.current = ''
    setShow(false)
    onBack?.()
  }

  return (
    <Main>
      <div className={styles['video-back']}>
        <Back dir="rtl" onBack={handleBack} text="视频回放" />
        <div className={styles.content}>
          <div className={styles['video-player']}>
            <VideoPlayer
              id="history-video"
              source={vodUrl}
              beginTime={beginTime}
              endTime={endTime}
              height="628px"
              onOvertime={onOvertime}
              deviceName={deviceName}
              videoPlayPlugin={videoPlayPlugin}
              productCode={productCode}
              visible={show}
            />
          </div>
          <div className={styles.info}>
            <div className={styles['device-name']}>{deviceName}</div>
            <div className={styles['sub-title']}>回放时间</div>
            <div className={styles.form}>
              <div className={styles['form-item']}>
                <label>开始时间：</label>
                <DatePicker onChange={setBegin} value={begin} style={{ width: 235 }} showTime />
              </div>
              <div className={styles['form-item']}>
                <label>截止时间：</label>
                <DatePicker onChange={setEnd} value={end} style={{ width: 235 }} showTime />
              </div>
            </div>
            {!!eventList?.length && (
              <>
                <div className={styles['sub-title']}>历史事件</div>
                <ul className={styles['time-line']}>
                  {eventList.map((item, index) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <li key={index} className={styles['time-line-item']}>
                      <span className={styles.time}>{item.eventTime}</span>
                      <div className={styles.desc}>
                        <span>{item.eventTypeName}</span>
                        <a onClick={() => onTrace?.(item.eventTime)}>查看&gt;</a>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        <Trace
          visible={showTrace}
          onCancel={() => setShowTrace(false)}
          devId={devId}
          deviceName={deviceName}
          time={eventTime}
        />
      </div>
    </Main>
  )
}
export default VideoBack
