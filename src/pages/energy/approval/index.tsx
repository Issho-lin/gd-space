/*
 * @Author: linqibin
 * @Date: 2024-04-30 11:43:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-06 09:22:59
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Form, NewTitle, Table } from '@components'
import { Tabs } from 'antd'
import { useEffect, useMemo, useReducer, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SearchForm from './search'
import { useApi, useColumn, useLocation } from '@hooks'
import { _columns } from './const'
import { useNavigate } from 'react-router-dom'
import ProjectSelect from '../common/project'

const Approval: React.FC = () => {
  const { t } = useTranslation('energy')
  const items = useMemo(() => {
    return [
      { key: '0', tabKey: '0', label: t('approval.pending') },
      { key: '1', tabKey: '1', label: t('approval.launch') },
    ]
  }, [t])

  const { query } = useLocation<{ queryType: string }>()

  const [queryType, setQueryType] = useState('0')

  const [projectId, setProjectId] = useState<number>()

  const navigate = useNavigate()

  const { useApprovalApi } = useApi('EnergyApproval')
  const { getApprovalPages, approvalPages, pagesLoading, total } = useApprovalApi()

  const [searchForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  useEffect(() => {
    if (query.queryType) {
      setQueryType(query.queryType)
    }
  }, [query.queryType])

  useEffect(() => {
    if (!projectId) return
    getApprovalPages({
      ...page,
      ...queryParams,
      queryType,
      projectId,
    })
  }, [getApprovalPages, page, projectId, queryParams, queryType])

  const onTableAction = (type: string, record: (typeof approvalPages)[0]) => {
    if (type === 'detail') {
      navigate(
        location.pathname +
          '/' +
          record.quotaPlanId +
          '?queryType=' +
          queryType +
          '&approvalId=' +
          record.approvalId,
        { state: record },
      )
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: onTableAction,
  })
  return (
    <Main>
      <Tabs
        items={items}
        activeKey={queryType}
        onChange={setQueryType}
        tabBarExtraContent={{ right: <ProjectSelect value={projectId} onChange={setProjectId} /> }}
      />
      <NewTitle style={{ height: 'auto', marginBottom: 16 }}>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="approvalId"
        columns={columns}
        dataSource={approvalPages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={pagesLoading}
      />
    </Main>
  )
}
export default Approval
