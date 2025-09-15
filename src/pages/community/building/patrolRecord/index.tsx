/*
 * @Author: liuyue
 * @Date: 2022-04-28 14:35:18
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-14 10:23:40
 * @Description: 巡检记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useState, useMemo } from 'react'
import { Icon, Title, Button, Table, SelectWithCache, FuncButton } from '@/components'
import { DatePicker } from 'antd'
import { useApi } from '@/hooks'
import styles from './index.module.less'
import { useColumns } from './const'
import Report from './report'
import cx from 'classnames'
import dayjs from 'dayjs'
import { Empty } from '@/components'
// const moment = require('moment')
import { TdWithCopy } from '@/components'

const PatrolRecord: React.FC = () => {
  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉
  const { useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()

  const {
    useOneClickInspectionAPi,
    useInspectionItemInfoAPi,
    useInspectionPageAPi,
    useInspectionTotalAPi,
  } = useApi('PatrolRecord')

  const { oneClickInspection } = useOneClickInspectionAPi()
  const { recordList, recordInfo, fetchInspectionItemInfo } = useInspectionItemInfoAPi()
  const { total, inspectionPage, fetchInspectionPage } = useInspectionPageAPi()
  const { inspectionTotal, fetchInspectionTotal } = useInspectionTotalAPi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  const [date, setDate] = useState(dayjs())

  const [showReport, setShowReport] = useState(false)

  const [selectIdx, setSelectIdx] = useState<number>()
  const [selectInfo, setSelectInfo] = useState<any>()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [status, setStatus] = useState<number>()

  const filters = useMemo(() => {
    return { date: dayjs(date).format('YYYY-MM-DD'), projectId }
  }, [date, projectId])

  //项目下拉
  useEffect(() => {
    fetchShowManufacture()
  }, [fetchShowManufacture])

  //巡检记录列表
  const fetchList = useCallback(() => {
    if (filters.projectId && filters.date) {
      fetchInspectionItemInfo({
        data: {
          systemProjectId: filters.projectId,
          inspectionDate: filters.date,
        },
      })
    }
  }, [fetchInspectionItemInfo, filters])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  //一键巡检
  const handleInspection = useCallback(() => {
    if (filters.projectId) {
      oneClickInspection({ systemProjectId: filters.projectId }, () => {
        setDate(dayjs())
      })
    }
  }, [filters.projectId, oneClickInspection])

  //巡检记录详情
  useEffect(() => {
    if (recordList && recordList.length !== 0) {
      setSelectIdx(0)
      setSelectInfo({
        recordName: recordList[0].inspectionRcordName,
        id: recordList[0].id,
      })
    } else {
      setSelectIdx(undefined)
      setSelectInfo(undefined)
    }
    setStatus(-1)
  }, [recordList])

  //选择记录
  const selectRecord = useCallback((item, idx) => {
    setSelectIdx(idx)
    setSelectInfo({
      recordName: item.inspectionRcordName,
      id: item.id,
    })
    setPage((p) => ({ ...p, pageNum: 1 }))
    setStatus(-1)
  }, [])

  //详情列表
  const fetchDetailList = useCallback(() => {
    if (selectInfo) {
      fetchInspectionPage({
        ...page,
        inspectionRecordId: selectInfo.id,
        status: status === -1 ? undefined : status,
      })
    }
  }, [fetchInspectionPage, page, selectInfo, status])

  useEffect(() => {
    fetchDetailList()
  }, [fetchDetailList])

  //筛选状态
  const onFilter = useCallback(({ value }) => {
    setStatus(value)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  const [columns] = useColumns(onFilter, status)

  //详情头部
  const fetchDetailTop = useCallback(() => {
    if (selectInfo) {
      fetchInspectionTotal({
        inspectionRecordId: selectInfo.id,
      })
    }
  }, [fetchInspectionTotal, selectInfo])

  useEffect(() => {
    fetchDetailTop()
  }, [fetchDetailTop])

  // 查看巡检报告
  const handleShowReport = useCallback(() => {
    setShowReport(true)
  }, [])

  const hideReport = useCallback(() => {
    setShowReport(false)
  }, [])

  const disabledDate = useCallback((current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf('day')
  }, [])

  return (
    <>
      <div className={styles.patrolRecord} style={{ display: !showReport ? 'block' : 'none' }}>
        <Title>
          <SelectWithCache
            options={projectOptions}
            width={160}
            placeholder="所有项目"
            cacheKey="selectedCache-patrolRecord"
            initValue={true}
            value={projectId}
            onChange={(v, option: any) => {
              setProjectId(v)
              setProjectName(option?.children || option?.label)
            }}
          />

          <DatePicker
            style={{ width: 180, marginLeft: 8 }}
            value={date}
            allowClear={false}
            disabledDate={disabledDate}
            onChange={(v) => {
              setDate(v as any)
            }}
          />
          <FuncButton
            code={['report']}
            render={{
              report: (
                <Button
                  type="primary"
                  onClick={handleShowReport}
                  disabled={!projectId || !date || !selectInfo?.id}
                  icon="report"
                >
                  查看巡检报告
                </Button>
              ),
            }}
          />
        </Title>

        <div className={styles.record}>
          <div className={styles.left}>
            <FuncButton
              code={['inspection']}
              render={{
                inspection: (
                  <div className={styles.inspection}>
                    <Button icon="patrol2" type="primary" onClick={handleInspection}>
                      一键巡检
                    </Button>
                  </div>
                ),
              }}
            />

            <div className={styles.baseInfo}>
              <div className={styles.total}>
                巡检设备数{' '}
                <span className={styles.num}>{recordInfo.inspectionDeviceCount || 0}</span>
              </div>
              <div className={styles.detailed}>
                <div className={styles.error}>
                  <span className={styles.point} /> 异常 {recordInfo.faultCount || 0}
                </div>
                <div className={styles.nomal}>
                  <span className={styles.point} /> 正常 {recordInfo.normalCount || 0}
                </div>
              </div>
            </div>
            <div className={styles.list}>
              {recordList?.length !== 0 ? (
                recordList?.map((item: any, idx: any) => {
                  return (
                    <div
                      className={cx({ [styles.item_select]: selectIdx === idx }, styles.item)}
                      // eslint-disable-next-line react/no-array-index-key
                      key={idx}
                      onClick={() => selectRecord(item, idx)}
                    >
                      <div className={styles.main}>
                        <div className={styles.name}>
                          <Icon name="pump" className={styles.icon} />
                          <TdWithCopy>{item.inspectionRcordName || '--'}</TdWithCopy>
                        </div>
                        <div className={styles.type}>
                          巡检类型: {item.inspectionTypeName || '--'}
                        </div>
                        <div className={styles.time}>巡检时间：{item.inspectionTime || '--'}</div>
                        <div
                          className={item.faultFlag === 1 ? styles.errorStatus : styles.nomalStatus}
                        >
                          {item.faultFlag === 1 && <span className={styles.point} />}
                          {item.faultFlag === 1 ? '异常' : '正常'}
                        </div>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className={styles.nodata}>
                  <Empty />
                </div>
              )}
            </div>
          </div>
          {selectInfo ? (
            <div className={styles.right}>
              <div className={styles.title}>
                <Icon name="pump" className={styles.icon} /> {selectInfo?.recordName || '--'}
              </div>

              <div className={styles.baseInfo}>
                <div className={styles.item}>
                  设备数量： <span className={styles.num}>{inspectionTotal?.deviceCount || 0}</span>
                </div>
                <div className={styles.item}>
                  检查项：{' '}
                  <span className={styles.num}>{inspectionTotal?.checkItemCount || 0}</span>
                </div>
                <div className={styles.item}>
                  异常项：{' '}
                  <span className={styles.errorNum}>{inspectionTotal?.faultCount || 0}</span>
                </div>
              </div>

              <Table
                columns={columns}
                dataSource={inspectionPage}
                scrollX={1100}
                scrollY={inspectionPage.length !== 0 && inspectionPage.length > 10 ? 500 : null}
                total={total}
                current={page.pageNum}
                pageSize={page.pageSize}
                onPageChange={setPage}
                rowKey={(record) => record.id}
              />
            </div>
          ) : (
            <div className={styles.right}>
              <div className={styles.nodata} style={{ marginTop: '160px' }}>
                <Empty />
              </div>
            </div>
          )}
        </div>
      </div>

      <Report
        visibility={showReport}
        hideReport={hideReport}
        projectId={projectId}
        projectName={projectName}
        inspectionRecordId={selectInfo?.id}
        date={dayjs(date).format('YYYY-MM-DD')}
        dateName={dayjs(date).format('YYYY年MM月DD日')}
      />
    </>
  )
}
export default PatrolRecord
