/*
 * @Author: linqibin
 * @Date: 2022-04-18 16:42:58
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-09 17:31:43
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal } from '@/components'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import VideoPlayer from '../history/video'
import styles from './trace.module.less'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  deviceName?: string
  time?: string
  devId: number
  getContainer?: () => HTMLElement
}

const Trace: React.FC<PropsType> = ({
  visible,
  deviceName,
  time,
  onCancel,
  devId,
  getContainer,
}) => {
  const { useAliyunLocalApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLocal } = useAliyunLocalApi()

  const [vodUrl, setVodUrl] = useState('')
  const [show, setShow] = useState(false)
  const [productCode, setProductCode] = useState('')
  // 开始时间，往前倒5分钟
  const beginTime = useMemo(() => {
    if (!time) {
      return ''
    }
    return dayjs(time).subtract(5, 'minute').format('YYYY-MM-DD HH:mm:ss')
  }, [time])
  //   结束时间，往后加5分钟
  const endTime = useMemo(() => {
    if (!time) {
      return ''
    }
    return dayjs(time).add(5, 'minute').format('YYYY-MM-DD HH:mm:ss')
  }, [time])
  //   获取历史视频资源
  const fetchVideoSource = useCallback(
    async ({ begin, end }) => {
      if (!devId || !begin || !end) {
        return
      }
      const res = await fetchAliyunVideoLocal({
        devId,
        beginTime: begin,
        endTime: end,
      })
      console.log(res?.vodUrl, '====')
      if (res) {
        setShow(true)
        setProductCode(res.productCode)
        setTimeout(() => {
          setVodUrl(res.vodUrl)
        }, 500)
      } else {
        onCancel?.()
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
    } else {
      fetchVideoSource({
        begin: beginTime,
        end: endTime,
      })
    }
  }, [beginTime, endTime, fetchVideoSource, visible])

  return (
    <Modal
      open={show}
      wrapClassName="security-trace-player-modal"
      title={
        <div className={styles.title}>
          <span className={styles['device-name']}>{deviceName}</span>
          <span className={styles.time}>{time}</span>
        </div>
      }
      onCancel={() => {
        setShow(false)
        onCancel?.()
      }}
      footer={null}
      width={940}
      // zIndex={100002}
      getContainer={getContainer}
      styles={{ header: { marginBottom: 0 } }}
    >
      {!!vodUrl && (
        <VideoPlayer
          id={`trace-video-${devId}`}
          videoPlayPlugin={1}
          source={vodUrl}
          beginTime={beginTime}
          endTime={endTime}
          height="500px"
          onOvertime={onOvertime}
          visible={show}
          productCode={productCode}
        />
      )}
    </Modal>
  )
}
export default Trace
