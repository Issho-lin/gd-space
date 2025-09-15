/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 10:01:13
 * @Description: 运行日志
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, NewTitle, Table } from '@/components'
import { useEffect, useReducer, useState } from 'react'
import SearchForm from './search'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'

const RunningLog: React.FC = () => {
  const navigate = useNavigate()

  const { useRunLogApi } = useApi('Running')
  const { total, runLogList, fetchRunLogPag, loading } = useRunLogApi()

  // 搜索表单对象
  const [searchForm] = Form.useForm()
  // 查询参数
  const [filters, updateFilters] = useReducer(() => {
    const value = searchForm.getFieldsValue()
    return {
      ...value,
      time: undefined,
      startTriggerTime: value?.time
        ? dayjs(value?.time?.[0])?.format('YYYY-MM-DD') + ' 00:00:00'
        : undefined,
      endTriggerTime: value?.time
        ? dayjs(value?.time?.[1])?.format('YYYY-MM-DD') + ' 23:59:59'
        : undefined,
    }
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  // 获取列表数据
  useEffect(() => {
    fetchRunLogPag({ ...page, ...filters })
  }, [fetchRunLogPag, filters, page])

  // 查询事件
  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  // 表格操作事件
  const onActions = (_type: string, record: any) => {
    navigate(`/community/running/detail/${record.id}`)
  }

  // 列表操作栏
  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    onClick: onActions,
  })

  return (
    <Main>
      <NewTitle>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={runLogList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey="id"
        loading={loading}
      />
    </Main>
  )
}
export default RunningLog
