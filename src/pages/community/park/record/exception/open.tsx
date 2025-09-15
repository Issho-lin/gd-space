/*
 * @Author: linqibin
 * @Date: 2022-02-14 11:56:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 10:27:09
 * @Description: 异常开闸记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Table, Form } from '@/components'
import {
  errorOpenRecordcolumn1,
  errorOpenRecordcolumn2,
  errorTypeOenOp,
  filtersOptions,
} from '../const'
import { useApi, useColumn, useFilters, useResize } from '@/hooks'
import styles from '../index.module.less'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from '../filterForm'
import dayjs from 'dayjs'
import { OpenDetail } from './openDetail'
import Main from '@/layouts/main'

const ParkExceptionOpenRecord: React.FC = () => {
  const [size] = useResize()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  const { useErrorOpenRecordAPi, useExportErrorOpenAPi } = useApi('ParkLot')
  const { fetchErrorOpenList, errorOpenList, total, loading } = useErrorOpenRecordAPi() //列表获取
  const { fetchExportErrorOpenList, loading: exportLoading } = useExportErrorOpenAPi() //导出功能

  const [filters, setFilters] = useState({
    beginTime: dayjs().subtract(6, 'day').format('YYYY-MM-DD') + ' 00:00:00',
    endTime: dayjs().format('YYYY-MM-DD') + ' 23:59:59',
  })
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()

  const [showDetail, setShowDetail] = useState(false)
  const [recordInfo, setRecordInfo] = useState({}) //详情页某个记录信息

  const [errorType, setErrorType] = useState<number>()

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    fetchErrorOpenList({
      ...page,
      ...filters,
      errorType,
    })
  }, [errorType, fetchErrorOpenList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleAction = useCallback((type, record) => {
    if (type === 'detail') {
      setRecordInfo(record)
      setShowDetail(true)
      return
    }
  }, [])

  // 配置表格过滤项
  const [filterColumn] = useFilters({
    _columns: [
      ...errorOpenRecordcolumn1,
      {
        key: 'errorType',
        title: '异常开闸类型',
        ellipsis: true,
        width: 130,
        filters: filtersOptions,
        onFilter: (v: number) => {
          setErrorType(v !== -1 ? v : undefined)
          setFilters((p: any) => ({ ...p }))
          setPage((p) => ({ ...p, pageNum: 1 }))
        },
        render: (text: string) => {
          const errorTypeName = errorTypeOenOp[text] || '--'
          return errorTypeName
        },
      },
      ...errorOpenRecordcolumn2,
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumn,
    width: size > 1800 ? 50 : 60,
    actions: ['detail'],
    onClick: handleAction,
    fixed: 'right',
  })

  //列表查询
  const handleSearch = useCallback(() => {
    const values = form.getFieldsValue()

    const { openTime } = values
    const [beginTime, endTime] =
      openTime?.map((item: string) => dayjs(item).format('YYYY-MM-DD')) || []

    delete values.openTime
    setFilters({
      ...values,
      beginTime: beginTime ? beginTime + ' 00:00:00' : undefined,
      endTime: endTime ? endTime + ' 23:59:59' : undefined,
    })

    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [form])

  //项目下拉
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //导出记录
  const handleExportErrorRecord = useCallback(() => {
    fetchExportErrorOpenList(filters)
  }, [fetchExportErrorOpenList, filters])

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
          inOrOutShow={false}
          exportLoading={exportLoading}
        />
        <Table
          columns={columns}
          dataSource={errorOpenList}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowKey={(record) => record.id}
          scrollX={1300}
          loading={loading}
        />
        <OpenDetail visible={showDetail} recordInfo={recordInfo} onClose={onCloseDetail} />
      </div>
    </Main>
  )
}
export default ParkExceptionOpenRecord
