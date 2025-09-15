/*
 * @Author: linqibin
 * @Date: 2022-04-06 12:19:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 09:32:37
 * @Description: 执行任务
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MainWithCard from '@/layouts/withCard'
import { BackToPrev, Icon, Form } from '@/components'
import { SplitScreen, SplitSelector } from '../../monitor/screen/split'
import Snapshot from '../../monitor/screen/snapshot'
import VideoPlayer from './live'
import Audit from './audit'
import { useApi } from '@/hooks'
import { withFullScreen } from '@/hoc'
import styles from './execute.module.less'
// import type { IRouteComponentProps } from 'umi'
import { message } from 'antd'
import { PatrolModeTypes } from '@/assets/define/const'
import { useParams } from 'react-router-dom'

const FullScreen = withFullScreen(<Icon name="fullPage" size={18} color="#222121" />)

const Execute: React.FC = () => {
  const params = useParams<{ id: string }>()
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()
  const { usePatrolExecuteApi } = useApi('SecurityPatrol')
  const { fetchPatrolJobDetail, patrolDetail, deviceAndStandard } = usePatrolExecuteApi()

  const contentRef = useRef<HTMLDivElement>(null)

  const [form] = Form.useForm()

  const [active, setActive] = useState(0)
  const [source, setSource] = useState<string[]>([])
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [shotImg, setShotImg] = useState('')
  const [splitCount, setSplitCount] = useState(9)
  const [remainTime, setRemainTime] = useState(-1)
  const [watched, setWatched] = useState({})
  const [devId, setDevId] = useState(0)

  const handleSnapshot = useCallback((url: string) => {
    setShotImg(url)
    setShowSnapshot(true)
  }, [])

  const onPrev = useCallback(() => {
    if (remainTime > 0 && source.length > 0) {
      message.info('请先完成当前视频观看')
      return
    }
    setActive((idx) => {
      if (idx === 0) {
        return 0
      }
      return idx - 1
    })
  }, [remainTime, source.length])

  const onNext = useCallback(() => {
    if (remainTime > 0 && source.length > 0) {
      message.info('请先完成当前视频观看')
      return
    }
    setActive((idx) => {
      if (idx === splitCount - 1) {
        return idx
      }
      return idx + 1
    })
  }, [remainTime, source.length, splitCount])

  const onStart = useCallback(
    async (id, index, check) => {
      console.log(remainTime, source)
      if (remainTime > 0 && source.length > 0) {
        message.info('请先完成当前视频观看')
        return
      }
      setRemainTime(check)
      setSource([])
      setDevId(id)
      const res = await fetchAliyunVideoLive({
        devId: id,
      })
      if (res) {
        setSource((s) => {
          s[index] = res.wsVideoUrl || res.videoUrl
          return [...s]
        })
        // setSource('//player.alicdn.com/video/editor.mp4')
        // setSource(res.vodUrl)
      }
    },
    [fetchAliyunVideoLive, remainTime, source],
  )

  const taskData = useMemo(() => {
    return {
      taskName: patrolDetail?.name,
      taskTime: patrolDetail?.jobTime,
      deviceNum: patrolDetail?.deviceCount,
    }
  }, [patrolDetail])

  const standard = useMemo(() => {
    const { deviceName, standardList } = deviceAndStandard?.[active] || {}
    return {
      deviceName,
      standardList,
    }
  }, [active, deviceAndStandard])

  const onTimeupdate = useCallback((time, check) => {
    setRemainTime((t) => {
      if (t === 0) {
        return t
      }
      return check - Math.floor(time)
    })
  }, [])

  const onCellClick = useCallback(
    (idx) => {
      if (remainTime > 0 && source.length > 0) {
        message.info('请先完成当前视频观看')
        return
      }
      setActive(idx)
    },
    [remainTime, source.length],
  )

  const finished = useMemo(() => {
    return Object.keys(watched).map((key) => watched[key]).length === deviceAndStandard.length
  }, [deviceAndStandard.length, watched])

  useEffect(() => {
    setActive((idx) => {
      if (idx >= splitCount) {
        return splitCount - 1
      }
      return idx
    })
  }, [splitCount])

  useEffect(() => {
    const { id } = params
    console.log(id)
    if (!id) {
      return
    }
    fetchPatrolJobDetail({
      id: +id,
    })
  }, [fetchPatrolJobDetail, params])

  useEffect(() => {
    if (remainTime === 0) {
      setWatched((w) => {
        w[devId] = true
        return { ...w }
      })
    }
  }, [active, devId, remainTime])

  return (
    <MainWithCard content={<div className={styles.execute} />}>
      <div className={styles.header}>
        <BackToPrev>
          <div className={styles.title}>
            边界监控
            <span className={styles.tag}>
              {PatrolModeTypes.find((item) => item.value === patrolDetail?.type)?.label}
            </span>
          </div>
        </BackToPrev>
      </div>
      <div className={styles.content}>
        <div ref={contentRef} className={styles['split-screen']}>
          <div className={styles.tool}>
            {/* @ts-ignore */}
            <SplitSelector onSplit={setSplitCount} getPopupContainer={() => contentRef.current} />
            <FullScreen el={contentRef.current} />
          </div>
          <SplitScreen active={active} onCellClick={onCellClick}>
            {new Array(splitCount).fill(0).map((_item, index) => {
              const item = deviceAndStandard?.[index]
              return (
                <div
                  // eslint-disable-next-line react/no-array-index-key
                  key={index}
                  className={styles['video-box']}
                >
                  {!!source[index] && remainTime >= 0 && (
                    <div className={styles['cut-down']}>
                      {remainTime === 0 ? (
                        '已完成观看'
                      ) : (
                        <>
                          还有 <span>{remainTime}s</span> 观看结束
                        </>
                      )}
                    </div>
                  )}
                  <VideoPlayer
                    devId={item?.devId}
                    deviceName={item?.deviceName}
                    src={source[index]}
                    onSnapshot={handleSnapshot}
                    onStart={(id) => onStart(id, index, item.checkTime)}
                    onTimeupdate={(time) => onTimeupdate(time, item?.checkTime)}
                  />
                </div>
              )
            })}
          </SplitScreen>
        </div>
        <Audit
          onPrev={onPrev}
          onNext={onNext}
          taskData={taskData}
          // @ts-ignore
          standard={standard}
          finished={finished}
        />
      </div>
      <Snapshot
        form={form}
        devId={1}
        visible={showSnapshot}
        url={shotImg}
        // deviceData={deviceData}
        onCancel={() => setShowSnapshot(false)}
      />
    </MainWithCard>
  )
}
export default Execute
