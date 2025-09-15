/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:54:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:43:04
 * @Description: 智能巡更-巡更报告
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import { Select, Query, ButtonSeries, Button, Table, Form, NewTitle } from '@/components'
import { DatePicker } from 'antd'
import { _columns } from './const'
import { useColumn, useApi, useResize } from '@/hooks'
import dayjs from 'dayjs'
// import { history } from 'umi'
import type { PatrolReportType } from '@/api/community/security/patrol'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const SecurityPatrolReport: React.FC = () => {
  const { usePatrolReportApi } = useApi('SecurityPatrol')
  const { fetchPatrolJobReport, total, patrolReport, loading } = usePatrolReportApi()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const navigate = useNavigate()

  const [size] = useResize()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    const values = filterForm.getFieldsValue()
    return {
      ...values,
      jobTime: values.jobTime ? dayjs(values.jobTime).format('YYYY-MM-DD') : undefined,
    }
  }, {})

  const fetchList = useCallback(() => {
    fetchPatrolJobReport({
      ...page,
      ...filters,
    })
  }, [fetchPatrolJobReport, filters, page])

  const onTableActions = useCallback(
    (type: string, record: PatrolReportType) => {
      if (type === 'detail') {
        if (!record.projectId || !record.id) {
          return
        }
        navigate(`${location.pathname}/${record.id}?pid=${record.projectId}&time=${record.jobTime}`)
      }
    },
    [navigate],
  )

  const [columns] = useColumn({
    _columns,
    width: size < 1700 ? 50 : 40,
    actions: ['detail'],
    onClick: onTableActions,
    fixed: 'right',
  })

  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <Main>
      <NewTitle>
        <Form form={filterForm} layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="请选择项目"
              allowClear
              options={projectOptions}
              style={{ width: 160 }}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item name="jobTime">
            <DatePicker style={{ width: 220 }} allowClear />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="请输入巡更报告名称" style={{ width: 220 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={handleSearch} icon="search">
            查询
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        rowKey="listId"
        columns={columns}
        dataSource={patrolReport}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
    </Main>
  )
}
export default SecurityPatrolReport
