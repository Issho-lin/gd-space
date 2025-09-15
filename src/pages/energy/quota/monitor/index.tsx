/*
 * @Author: linqibin
 * @Date: 2024-04-25 14:40:15
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-08 09:48:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import Main from '@/layouts/main'
import { Form, NewTitle, Table } from '@components'
import SearchForm from './search'
import { useApi, useColumn } from '@hooks'
import { _columns } from './const'
import { useEffect, useReducer, useState } from 'react'
import ProjectSelect from '../../common/project'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import ChartModal from './chartModal'

const QuotaMonitor: React.FC = () => {
  const { t } = useTranslation('energy')

  const navigate = useNavigate()

  const { useQuotaMonitorApi } = useApi('EnergyQuota')
  const { getQutoMonitorPages, total, monitorPages, pageLoading, getQutoMonitorHour, monitorHour } =
    useQuotaMonitorApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()

  const [searchForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [unit, setUnit] = useState<string>()

  const [queryParams, getQueryParams] = useReducer(
    () => {
      const params = searchForm.getFieldsValue()
      return {
        ...params,
        dayTime: dayjs(params.dayTime).format('YYYY-MM-DD'),
      }
    },
    { dayTime: dayjs().subtract(1, 'day').format('YYYY-MM-DD') },
  )

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  useEffect(() => {
    if (!projectId) return
    getQutoMonitorPages({
      ...page,
      ...queryParams,
      projectId,
    })
  }, [getQutoMonitorPages, page, projectId, queryParams])

  const [visible, setVisible] = useState(false)

  const onTableAction = (type: string, record: (typeof monitorPages)[0]) => {
    //
    console.log(type, projectName)
    if (type === 'exception') {
      navigate(
        location.pathname +
          '/' +
          record.quotaPlanId +
          '?time=' +
          queryParams.dayTime +
          '&unit=' +
          record.basicUnit,
      )
    } else if (type === 'detail') {
      setVisible(true)
      setUnit(record.basicUnit)
      getQutoMonitorHour({
        quotaPlanId: record.quotaPlanId,
        dayTime: queryParams.dayTime,
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'exception'],
    fixed: 'right',
    width: 160,
    onClick: onTableAction,
    renderCustom: {
      exception: (record: (typeof monitorPages)[0]) => {
        if (record.monitorStatus === 0) {
          return <a>{t('quota.monitor.exception')}</a>
        }
        return null
      },
    },
  })

  const onChangeProject = (v: number, n: string) => {
    setProjectId(v)
    setProjectName(n)
  }

  return (
    <Main>
      <ProjectSelect value={projectId} onChange={onChangeProject} />
      <NewTitle>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        columns={columns}
        dataSource={monitorPages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        rowKey="quotaPlanId"
        loading={pageLoading}
      />
      <ChartModal
        data={monitorHour as any}
        unit={unit}
        visible={visible}
        onCancel={() => setVisible(false)}
      />
    </Main>
  )
}
export default QuotaMonitor
