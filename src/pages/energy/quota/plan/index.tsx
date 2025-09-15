/*
 * @Author: linqibin
 * @Date: 2024-04-25 14:39:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-28 11:16:32
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import SearchForm from './search'
import { Form, FuncButton, NewTitle, Table } from '@components'
import { _columns } from './const'
import { useApi, useColumn } from '@hooks'
import Log from './log'
import { useEffect, useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProjectSelect from '../../common/project'

const QuotaPlan: React.FC = () => {
  const { useQuotaPlanApi, useEnergyTypeList } = useApi('EnergyQuota')
  const { getQuotaPlanPage, pageLoading, quotaPlanPages, quotaPlanTotal, deleteQuotaPlan } =
    useQuotaPlanApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()

  const { energyTypeList } = useEnergyTypeList(projectId)

  const navigate = useNavigate()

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
    if (!projectId) return
    getQuotaPlanPage({
      ...page,
      ...queryParams,
      projectId,
    })
  }, [getQuotaPlanPage, page, projectId, queryParams])

  const [showLog, setShowLog] = useState(false)
  const [quotaPlanId, setQuotaPlanId] = useState<number>()

  const onCreate = () => {
    navigate(location.pathname + '/1?projectId=' + projectId + '&projectName=' + projectName)
  }

  const onTableAction = (type: string, record: (typeof quotaPlanPages)[0]) => {
    if (type === 'log') {
      setShowLog(true)
      setQuotaPlanId(record.quotaPlanId)
    } else if (type === 'edit') {
      navigate(
        location.pathname +
          '/2?projectId=' +
          projectId +
          '&projectName=' +
          projectName +
          '&quotaPlanId=' +
          record.quotaPlanId,
      )
    } else if (type === 'detail') {
      navigate(
        location.pathname +
          '/3?projectId=' +
          projectId +
          '&projectName=' +
          projectName +
          '&quotaPlanId=' +
          record.quotaPlanId,
      )
    } else if (type === 'delete') {
      deleteQuotaPlan({ quotaPlanId: record.quotaPlanId }, () => {
        if (page.pageNum > 1 && quotaPlanPages.length === 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'log', 'edit', 'delete'],
    fixed: 'right',
    width: 160,
    onClick: onTableAction,
    deleteTip: (record: (typeof quotaPlanPages)[0]) => `确定要删除【${record.planName}】吗？`,
    disabled: (type: string, record: (typeof quotaPlanPages)[0]) =>
      (type === 'edit' && (+record.planStatus > 1 || +record.approveStatus === 0)) ||
      (type === 'delete' && (+record.planStatus === 1 || +record.approveStatus === 0)),
  })

  const onChangeProject = (v: number, n: string) => {
    setProjectId(v)
    setProjectName(n)
    console.log(v, n)
  }
  return (
    <Main>
      <ProjectSelect value={projectId} onChange={onChangeProject} />
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onCreate} />}>
        <SearchForm form={searchForm} onSearch={onSearch} energyTypeList={energyTypeList} />
      </NewTitle>
      <Table
        order
        rowKey="quotaPlanId"
        columns={columns}
        dataSource={quotaPlanPages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={pageLoading}
        total={quotaPlanTotal}
      />
      <Log
        visible={showLog}
        onClose={() => setShowLog(false)}
        businessModule="quota_plan"
        businessId={quotaPlanId}
      />
    </Main>
  )
}
export default QuotaPlan
