/*
 * @Author: linqibin
 * @Date: 2022-04-07 11:14:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-12 10:22:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import VideoPlayer from './live'
import styles from './info.module.less'
import { Icon } from '@/components'
// import { history } from 'umi'
import type { EventType } from '@/api/community/security/video'
import cx from 'classnames'
import { useNavigate } from 'react-router-dom'

type PropsType = {
  source: string
  deviceName: string
  eventList?: EventType[]
  onClose?: () => void
  onShowVideo?: () => void
  accessToken?: string
  productCode: string
  onTokenRefresh?: () => void
}

const InfoContent: React.FC<PropsType> = ({
  source,
  deviceName,
  eventList,
  onClose,
  onShowVideo,
  productCode,
  accessToken,
  onTokenRefresh,
}) => {
  const navigate = useNavigate()

  const [selectPage, setSelectPage] = useState(1)

  const pageList = useMemo(() => {
    const pageNum = !!eventList?.length ? Math.ceil(eventList?.length / 2) : 0
    const ary: number[] = []
    for (let i = 1; i <= pageNum; i++) {
      ary.push(i)
    }
    return ary
  }, [eventList])

  const changeSelectPage = useCallback((item) => {
    setSelectPage(item)
  }, [])

  useEffect(() => {
    setSelectPage(1)
  }, [eventList])

  return (
    <>
      <div className={styles['info-window']}>
        <h3 className={styles['device-name']}>{deviceName}</h3>
        <span className={styles['close-icon']} onClick={onClose}>
          <Icon name="close" color="rgb(186 184 184)" />
        </span>
        <div className={styles.video}>
          {!!source && (
            <VideoPlayer
              id="map-real-time-video"
              src={source}
              productCode={productCode}
              accessToken={accessToken}
              onTokenRefresh={onTokenRefresh}
            />
          )}
        </div>
        <div className={styles.link}>
          <a onClick={onShowVideo}>查看实时画面</a>
        </div>
        {!!eventList?.length && (
          <div
            className={styles.alarm}
            style={{
              minHeight:
                !!pageList?.length && !!eventList?.length && eventList?.length > 2
                  ? '156px'
                  : 'fit-confitent',
            }}
          >
            {eventList?.slice(2 * (selectPage - 1), 2 * selectPage).map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <React.Fragment key={index}>
                <h3 className={styles['event-name']}>【{item.eventTypeName}】</h3>
                <div className={styles['alarm-item']}>
                  <div className={styles.content}>
                    <div className={styles.event}>
                      {item.eventDesc}
                      <a
                        className={styles.link}
                        onClick={() => navigate('/community/security-event')}
                      >
                        查看
                      </a>
                    </div>
                  </div>
                  <div className={styles.time}>{item.eventTime}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}

        {!!pageList?.length && !!eventList?.length && eventList?.length > 2 && (
          <div className={styles.pageList}>
            {pageList?.map((item, index) => (
              <div
                key={item}
                className={cx(styles.page, { [styles.selectPage]: index + 1 === selectPage })}
                onClick={() => {
                  if (item !== selectPage) {
                    changeSelectPage(item)
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
export default InfoContent
