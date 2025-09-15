/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:53:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:33:54
 * @Description: 智能巡更-任务列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Table, Form } from '@/components'
import { useCallback, useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import { useColumns } from './hooks'
import { useApi } from '@/hooks'
// import { history } from 'umi'
import { Modal } from 'antd'
import type { PatrolJobListType } from '@/api/community/security/patrol'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const SecurityPatrolList: React.FC = () => {
  const { usePatrolListApi, usePatrolExecuteApi } = useApi('SecurityPatrol')
  const { fetchPatrolJobDetail } = usePatrolExecuteApi()
  const {
    fetchPatrolJobList,
    patrolList,
    total,
    loading,
    dispatchUpdatePatrolJobStatus,
    dispatchHandlePatrolJobTime,
    updateLoading,
    handleLoading
  } = usePatrolListApi()

  const navigate = useNavigate()

  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    const values = filterForm.getFieldsValue()
    return {
      ...values,
      jobTime: values.jobTime ? dayjs(values.jobTime).format('YYYY-MM-DD') : undefined,
    }
  }, {})

  const [status, setStatus] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onFilter = useCallback((value) => {
    setStatus(value === -1 ? undefined : value)
    setPage((p) => ({ ...p, pageNum: 1 }))
    updateFilters()
  }, [])

  const fetchList = useCallback(() => {
    fetchPatrolJobList({
      ...page,
      ...filters,
      status,
    })
  }, [fetchPatrolJobList, filters, page, status])

  const onTableAction = useCallback(
    async (_type: string, record: PatrolJobListType) => {
      // 待执行：执行任务
      if (record.status === 3) {
        const res1 = await dispatchHandlePatrolJobTime({ id: record.id })
        if (res1?.code === -1) {
          return
        }
        const res2 = await fetchPatrolJobDetail({ id: record.id })
        if (res2?.code === -1 && res2?.message) {
          const { message } = res2
          let count = +message.replace(/[^0-9]/gi, '')
          if (Number.isNaN(count)) {
            return
          }
          const modal = Modal.success({
            title: message,
          })
          const timer = setInterval(() => {
            count -= 1
            if (count === 0) {
              clearInterval(timer)
              modal.update({
                title: '任务已生成，可立即前往执行',
                okText: '前往',
                closable: true,
                onOk: () => {
                  navigate(`${location.pathname}/${record.id}`)
                },
              })
              return
            }
            modal.update({
              title: message.replace(/[0-9]+/gi, `${count}`),
              onOk: () => {
                clearInterval(timer)
              },
            })
          }, 1000)
          return
        }

        if (res1?.code === 200 && res2?.code === 200) {
          navigate(`${location.pathname}/${record.id}`)
        }
        return
      }
      // 未开始：开始巡更
      if (record.status === 0 || record.status === 2) {
        dispatchUpdatePatrolJobStatus(
          {
            id: record.id,
            status: 3,
          },
          fetchList,
        )
      }
    },
    [dispatchHandlePatrolJobTime, dispatchUpdatePatrolJobStatus, fetchList, fetchPatrolJobDetail, navigate],
  )

  const [columns] = useColumns(onFilter, onTableAction)

  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <Main>
      <FilterForm form={filterForm} onSearch={handleSearch} />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={patrolList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || updateLoading || handleLoading}
      />
    </Main>
  )
}
export default SecurityPatrolList
