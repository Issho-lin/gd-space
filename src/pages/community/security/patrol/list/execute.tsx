/*
 * @Author: linqibin
 * @Date: 2022-04-06 12:19:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 16:32:49
 * @Description: 执行任务
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MainWithCard from '@/layouts/withCard'
import { Back, Form, Icon, Loading } from '@/components'
import { SplitScreen } from './split'
import Audit from './audit'
import { useApi } from '@/hooks'
import styles from './execute.module.less'
import { PatrolModeTypes } from '@/assets/define/const'
import { Empty, message } from 'antd'
import { PreviewImgModal } from '@/components/img/preview'
import { useNavigate, useParams } from 'react-router-dom'

const Execute: React.FC = () => {
  const params = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { usePatrolExecuteApi } = useApi('SecurityPatrol')
  const {
    fetchPatrolJobDetail,
    patrolDetail,
    deviceAndStandard,
    dispatchAddPatrolJob,
    loading,
    confirmLoading,
  } = usePatrolExecuteApi()

  const contentRef = useRef<HTMLDivElement>(null)

  const [form] = Form.useForm()

  const [active, setActive] = useState(0)
  const [remainTime, setRemainTime] = useState<number[]>([])
  const [imgUrl, setImgUrl] = useState('')
  const [zoom, setZoom] = useState(false)

  const timer = useRef(0)

  const finished = useMemo(() => {
    return remainTime.every((item) => item === 0)
  }, [remainTime])

  const onPrev = useCallback(() => {
    //
    if (active === 0) {
      return
    }
    if (remainTime[active] > 0) {
      message.info('当前任务观看时间未达标')
      return
    }
    setActive((a) => a - 1)
  }, [active, remainTime])

  const onNext = useCallback(() => {
    if (active === deviceAndStandard.length - 1) {
      return
    }
    if (remainTime[active] > 0) {
      message.info('当前任务观看时间未达标')
      return
    }
    setActive((a) => a + 1)
  }, [active, deviceAndStandard.length, remainTime])

  const onCellClick = useCallback(
    (idx) => {
      if (remainTime[active] > 0) {
        message.info('当前任务观看时间未达标')
        return
      }
      if (idx > deviceAndStandard.length - 1) {
        return
      }
      setActive(idx)
    },
    [active, deviceAndStandard.length, remainTime],
  )

  const taskData = useMemo(() => {
    return {
      taskName: patrolDetail?.name,
      taskTime: patrolDetail?.jobTime,
      deviceNum: patrolDetail?.deviceCount,
    }
  }, [patrolDetail])

  const list = useMemo(() => {
    if (!deviceAndStandard) {
      return
    }
    const { length } = deviceAndStandard
    let count = 0
    if (length < 9) {
      count = 9
    } else {
      count += length % 3
    }
    return new Array(count).fill(0).map((_item, idx) => {
      return deviceAndStandard[idx]
    })
  }, [deviceAndStandard])

  const onFinish = useCallback(
    (v) => {
      dispatchAddPatrolJob(
        {
          requestList: v,
        },
        () => {
          navigate('/community/security-patrol-list')
        },
      )
    },
    [dispatchAddPatrolJob, navigate],
  )

  const handleZoom = useCallback(
    (e: React.MouseEvent<HTMLDivElement, MouseEvent>, idx, url) => {
      if (idx !== active) {
        return
      }
      e.stopPropagation()
      e.preventDefault()
      setImgUrl(url)
      setZoom(true)
    },
    [active],
  )

  useEffect(() => {
    const { id } = params
    if (!id) {
      return
    }
    fetchPatrolJobDetail({
      id: +id,
    })
  }, [fetchPatrolJobDetail, params])

  useEffect(() => {
    if (deviceAndStandard.length) {
      const times = deviceAndStandard.map((item) => item.checkTime)
      setRemainTime(times)
    }
  }, [deviceAndStandard])

  useEffect(() => {
    timer.current = window.setInterval(() => {
      if (remainTime[active] > 0) {
        setRemainTime((r) => {
          r[active] -= 1
          return [...r]
        })
      } else {
        clearInterval(timer.current)
      }
    }, 1000)
    return () => {
      clearInterval(timer.current)
      timer.current = 0
    }
  }, [active, remainTime])

  return (
    <MainWithCard content={<div className={styles.execute} />}>
      <div className={styles.header}>
        <Back
          dir="rtl"
          text={
            <>
              {patrolDetail?.name}-
              {PatrolModeTypes.find((item) => item.value === patrolDetail?.type)?.label}
            </>
          }
        />
      </div>
      <div className={styles.content}>
        <div ref={contentRef} className={styles['split-screen']}>
          <SplitScreen active={active} onCellClick={onCellClick}>
            {list?.map((item, index) => {
              if (!item) {
                return (
                  <Empty
                    // eslint-disable-next-line react/no-array-index-key
                    key={index}
                    className={styles.empty}
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                  />
                )
              }
              return (
                <div key={item.id} className={styles['img-box']}>
                  <div className={styles['cut-down']}>
                    {remainTime[index] === 0 ? (
                      '已完成观看'
                    ) : (
                      <>
                        还有 <span>{remainTime[index]}s</span> 观看结束
                      </>
                    )}
                  </div>
                  <div
                    className={styles.zoom}
                    onClick={(e) => handleZoom(e, index, item.imagePath)}
                  >
                    <Icon name="zoom" size={16} color="#E6E6E6" />
                  </div>
                  {!item.imagePath ? (
                    <Icon name="picture" color="#cdced4" size={60} />
                  ) : (
                    <img src={item.imagePath} className={styles.img} alt="" />
                  )}
                </div>
              )
            })}
          </SplitScreen>
        </div>
        <Audit
          form={form}
          onPrev={onPrev}
          onNext={onNext}
          taskData={taskData}
          standard={deviceAndStandard}
          active={active}
          id={patrolDetail?.id}
          finished={finished}
          onFinish={onFinish}
          confirmLoading={confirmLoading}
        />
        {!!imgUrl && (
          <PreviewImgModal visible={zoom} onCancel={() => setZoom(false)} src={imgUrl} />
        )}
        <Loading show={loading} />
      </div>
    </MainWithCard>
  )
}
export default Execute
