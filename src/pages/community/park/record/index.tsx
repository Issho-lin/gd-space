/*
 * @Author: linqibin
 * @Date: 2022-02-14 11:55:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 10:23:26
 * @Description: 进出场记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Table, Form } from '@/components'
import { parkRecordcolumns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import styles from './index.module.less'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from './filterForm'
import { RecordDetail } from './recordDetail'
import dayjs from 'dayjs'
import { message } from 'antd'
import Main from '@/layouts/main'

const ParkAllAccessRecord: React.FC = () => {
  const [size] = useResize()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  const { useParkRecordAPi, useExportParkRecordAPi, useSyncParkRecordApi, useLotPicApi } =
    useApi('ParkLot')
  const { fetchParkRecordList, parkRecordList, total, loading } = useParkRecordAPi() //列表获取
  const { fetchExportParkRecordList, loading: exportLoading } = useExportParkRecordAPi() //导出功能
  const { dispatchSyncParkRecord, loading: syncLoading } = useSyncParkRecordApi()
  const { lotPicToBase64, loading: picLoading } = useLotPicApi()

  const [filters, setFilters] = useState({
    inBeginTime: dayjs().subtract(6, 'day').format('YYYY-MM-DD') + ' 00:00:00',
    inEndTime: dayjs().format('YYYY-MM-DD') + ' 23:59:59',
  })
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()

  const [showDetail, setShowDetail] = useState(false)
  const [recordInfo, setRecordInfo] = useState({}) //详情页某个记录信息

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    fetchParkRecordList({
      ...page,
      ...filters,
    })
  }, [fetchParkRecordList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleAction = useCallback(
    async (type, record) => {
      if (type === 'detail') {
        const res = await lotPicToBase64({
          inPicture: record.inPicture,
          inPicture2: record.inPicture2,
          outPicture: record.outPicture,
          outPicture2: record.outPicture2,
        })
        console.log(res)
        if (res) {
          setRecordInfo({
            ...record,
            inPicture: res.inPicture,
            inPicture2: res.inPicture2,
            outPicture: res.outPicture,
            outPicture2: res.outPicture2,
          })
        } else {
          setRecordInfo(record)
        }
        setShowDetail(true)
        console.log(record)
        return
      }
    },
    [lotPicToBase64],
  )

  const [columns] = useColumn({
    _columns: parkRecordcolumns,
    width: size > 1800 ? 50 : 60,
    actions: ['detail'],
    onClick: handleAction,
    fixed: 'right',
  })

  //列表查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()

    const { openTime, type } = values
    const [beginTime, endTime] =
      openTime?.map((item: string) => dayjs(item).format('YYYY-MM-DD')) || []

    delete values.type
    delete values.openTime
    //1进场 2出场
    setFilters({
      ...values,
      inBeginTime: type === 1 ? beginTime + ' 00:00:00' : undefined,
      inEndTime: type === 1 ? endTime + ' 23:59:59' : undefined,
      outBeginTime: type === 2 ? beginTime + ' 00:00:00' : undefined,
      outEndTime: type === 2 ? endTime + ' 23:59:59' : undefined,
      fieldBeginTime: type === 3 ? beginTime + ' 00:00:00' : undefined,
      fieldEndTime: type === 3 ? endTime + ' 23:59:59' : undefined,
    })
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  //项目下拉
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //导出记录
  const handleExportParkRecord = useCallback(() => {
    fetchExportParkRecordList(filters)
  }, [fetchExportParkRecordList, filters])

  // 同步记录
  const handleSyncRecord = useCallback(() => {
    const values = filterForm.getFieldsValue()
    const { openTime, projectId } = values
    const [startTime, endTime] =
      openTime?.map((item: string) => dayjs(item).format('YYYY-MM-DD')) || []

    if (!projectId) {
      message.info('请选择项目')
      return
    }
    if (!startTime || !endTime) {
      message.info('请选择起始时间')
      return
    }
    dispatchSyncParkRecord(
      {
        startTime,
        endTime,
        projectId,
      },
      fetchList,
    )
  }, [dispatchSyncParkRecord, fetchList, filterForm])

  const onCloseDetail = useCallback(() => {
    setShowDetail(false)
    setRecordInfo({})
  }, [])
  return (
    <Main>
      <div className={styles['pack-lot']}>
        <FilterForm
          form={filterForm}
          onSearch={handleSearch}
          projectOptions={projectOptions}
          onExport={handleExportParkRecord}
          onSync={handleSyncRecord}
          inOrOutShow={true}
          exportLoading={exportLoading}
          syncLoading={syncLoading}
        />
        <Table
          columns={columns}
          dataSource={parkRecordList}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowKey="id"
          scrollX={1300}
          loading={loading || picLoading}
        />
        <RecordDetail
          visible={showDetail}
          recordInfo={recordInfo}
          onClose={onCloseDetail}
          title="进出场详情"
        />
      </div>
    </Main>
  )
}
export default ParkAllAccessRecord
