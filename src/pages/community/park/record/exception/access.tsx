/*
 * @Author: linqibin
 * @Date: 2022-02-14 11:56:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 15:33:47
 * @Description: 异常进出记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Table, Form } from '@/components'
import { errorRecordcolumns } from '../const'
import { useApi, useColumn, useResize } from '@/hooks'
import styles from '../index.module.less'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from '../filterForm'
import { RecordDetail } from '../recordDetail'
import dayjs from 'dayjs'
import Main from '@/layouts/main'
const ParkExceptionAccessRecord: React.FC = () => {
  const [size] = useResize()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  const { useErrorRecordAPi, useExportErrorRecordAPi, useLotPicApi } = useApi('ParkLot')
  const { fetchErrorRecordList, ErrorRecordList, total, loading } = useErrorRecordAPi() //列表获取
  const { fetchExportErrorRecordList, loading: exportLoading } = useExportErrorRecordAPi() //导出功能
  const { lotPicToBase64, loading: picLoading } = useLotPicApi()

  const [filters, setFilters] = useState({
    inBeginTime: dayjs().subtract(6, 'day').format('YYYY-MM-DD') + ' 00:00:00',
    inEndTime: dayjs().format('YYYY-MM-DD') + ' 23:59:59',
  })
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()

  const [showDetail, setShowDetail] = useState(false)
  const [recordInfo, setRecordInfo] = useState({}) //详情页某个记录信息

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    fetchErrorRecordList({
      ...page,
      ...filters,
    })
  }, [fetchErrorRecordList, filters, page])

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
        return
      }
    },
    [lotPicToBase64],
  )
  const [columns] = useColumn({
    _columns: errorRecordcolumns,
    width: size > 1800 ? 50 : 60,
    actions: ['detail'],
    onClick: handleAction,
    fixed: 'right',
  })

  //列表查询
  const handleSearch = useCallback(() => {
    const values = form.getFieldsValue()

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
  }, [form])

  //项目下拉
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //导出记录
  const handleExportErrorRecord = useCallback(() => {
    fetchExportErrorRecordList(filters)
  }, [fetchExportErrorRecordList, filters])

  const onCloseDetail = useCallback(() => {
    setShowDetail(false)
    setRecordInfo({})
  }, [])

  return (
    <Main>
      <div className={styles['pack-lot']}>
        <FilterForm
          form={form}
          onSearch={handleSearch}
          projectOptions={projectOptions}
          onExport={handleExportErrorRecord}
          inOrOutShow={true}
          exportLoading={exportLoading}
        />
        <Table
          columns={columns}
          dataSource={ErrorRecordList}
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
          title="异常进出详情"
        />
      </div>
    </Main>
  )
}
export default ParkExceptionAccessRecord
