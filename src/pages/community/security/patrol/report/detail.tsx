/*
 * @Author: linqibin
 * @Date: 2022-04-19 12:11:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 16:55:08
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Icon, Loading, PreviewImg } from '@/components'
import { Collapse, Tabs } from 'antd'
import { useApi, useLocation } from '@/hooks'
import { PatrolModeTypes } from '@/assets/define/const'
import cx from 'classnames'
import styles from './detail.module.less'
// import type { IRouteComponentProps } from 'umi'
import type { StandardVOListType } from '@/api/community/security/patrol'
import { useParams } from 'react-router-dom'
import Main from '@/layouts/detail'

const PatrolReportDetail: React.FC = () => {
  const location = useLocation()
  const params = useParams<{ id: string }>()

  const { usePatrolReportApi } = useApi('SecurityPatrol')
  const { fetchPatrolReportDetail, patrolReportDetail, detailLoading } = usePatrolReportApi()

  const [standardVOList, setStandardVOList] = useState<StandardVOListType[]>([])
  const [active, setActive] = useState('')
  const [img, setImg] = useState('')
  const [curIdx, setCurIdx] = useState(0)

  const fetchDetail = useCallback(() => {
    const { id } = params
    const { pid, time } = location.query
    if (!id || !pid || !time) {
      return
    }
    fetchPatrolReportDetail({
      patrolId: +id,
      projectId: +pid,
      patrolDate: time,
    })
  }, [fetchPatrolReportDetail, location.query, params])

  const allList = useMemo(() => {
    const _list = patrolReportDetail?.jobTimeRangeVOList
      ?.map((item) =>
        item.executorNameVOList
          ?.map((ex) =>
            ex.deviceNameVOList?.map((dev) => ({
              ...dev,
              key: `${ex.executorId}-${dev.deviceId}`,
            })),
          )
          ?.flat(),
      )
      ?.flat()
    return _list || []
  }, [patrolReportDetail?.jobTimeRangeVOList])

  useEffect(() => {
    if (!allList.length) {
      return
    }
    const { standardVOList: list, showVideoImage, key } = allList[curIdx]
    setStandardVOList(list)
    setImg(showVideoImage)
    setActive(key)
  }, [allList, curIdx])

  useEffect(() => {
    fetchDetail()
  }, [fetchDetail])

  return (
    <Main title="巡更记录详情">
      <div className={styles.header}>
        {patrolReportDetail?.name}
        <span className={styles.tip}>
          {PatrolModeTypes.find((item) => item.value === patrolReportDetail?.type)?.label}
        </span>
      </div>

      <Tabs className="custom-tabs">
        {patrolReportDetail?.jobTimeRangeVOList?.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <Tabs.TabPane tab={`${item.jobTimeRange}任务`} key={index}>
            <div className={styles.errors}>
              异常项：<span className={styles.count}>{item.errorNum || 0}</span>
            </div>
            <div className={styles.content}>
              <div className={styles.left}>
                <Collapse
                  defaultActiveKey={new Array(item.executorNameVOList?.length)
                    ?.fill(0)
                    ?.map((_item, i) => i)}
                >
                  {item.executorNameVOList
                    ?.sort((a, b) => b?.deviceNameVOList?.length - a?.deviceNameVOList?.length)
                    ?.map((ex, idx) => (
                      <Collapse.Panel
                        // eslint-disable-next-line react/no-array-index-key
                        key={idx}
                        showArrow={false}
                        header={
                          <div
                            className={cx(styles.executor, {
                              [styles['has-error']]: !!ex.errorFlag,
                            })}
                          >
                            <span className={styles.name}>
                              <Icon name="executor" size={16} />
                              {ex.executorName}
                            </span>
                            {!!ex.handleTimeRange && (
                              <span className={styles.time}>执行时间：{ex.handleTimeRange}</span>
                            )}
                          </div>
                        }
                      >
                        {ex.deviceNameVOList?.map((dev) => (
                          <div
                            key={dev.deviceId}
                            className={cx(styles.device, {
                              [styles.active]: active === `${ex.executorId}-${dev.deviceId}`,
                            })}
                            onClick={() => {
                              setStandardVOList(dev.standardVOList)
                              const _active = `${ex.executorId}-${dev.deviceId}`
                              setActive(_active)
                              setImg(dev.showVideoImage)
                              const _curIdx = allList?.findIndex((li) => li.key === _active)
                              setCurIdx(_curIdx || 0)
                            }}
                          >
                            <span>{dev.deviceName}</span>
                            {/* <span className={styles.time} /> */}
                            {!!dev.errorFlag && <Icon name="alarm" color="#F3BB3F" />}
                          </div>
                        ))}
                      </Collapse.Panel>
                    ))}
                </Collapse>
              </div>
              <div className={styles.right}>
                <div className={styles['img-box']}>
                  {img ? (
                    <PreviewImg src={img} width="100%" height={332} mask={false} zoom={true} />
                  ) : (
                    <Icon name="picture" size={60} color="#cdced4" />
                  )}
                </div>
                {!!standardVOList.length && (
                  <div className={styles.standard}>
                    <h3 className={styles.title}>稽查项</h3>
                    {standardVOList.map((st, idx) => (
                      // eslint-disable-next-line react/no-array-index-key
                      <div key={idx} className={styles.item}>
                        <p className={styles.desc}>
                          {idx + 1}、{st.standDesc}
                        </p>
                        <div>
                          {!!st.status ? (
                            <span className={cx(styles.status, styles.normal)}>正常</span>
                          ) : (
                            <span className={cx(styles.status, styles.error)}>异常</span>
                          )}
                          <span className={styles.remark}>{st.remark}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {/* <div className={styles['button-group']}>
                  <span
                    className={styles.prev}
                    onClick={() => {
                      setCurIdx((i) => {
                        if (i === 0) {
                          return 0
                        }
                        return i - 1
                      })
                    }}
                  >
                    <Icon name="prev" color="#EA5532" />
                  </span>
                  <span
                    className={styles.next}
                    onClick={() => {
                      setCurIdx((i) => {
                        if (i === allList.length - 1) {
                          return i
                        }
                        return i + 1
                      })
                    }}
                  >
                    <Icon name="next" color="#EA5532" />
                  </span>
                </div> */}
              </div>
            </div>
          </Tabs.TabPane>
        ))}
      </Tabs>
      <Loading show={detailLoading}/>
    </Main>
  )
}
export default PatrolReportDetail
