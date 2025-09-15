/*
 * @Author: linqibin
 * @Date: 2024-07-25 15:00:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 14:09:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Button, Form, FuncButton, Modal, NewTitle, Table } from '@components'
import SearchForm from './search'
import { useApi, useColumn } from '@hooks'
import { _columns } from './const'
import { useEffect, useReducer, useState } from 'react'
import Detail from './detail'
import ProjectSelect from '../common/project'
import { useNavigate } from 'react-router-dom'

const PlanRecord: React.FC = () => {
  const {
    DispatchRecord: { useRecordApi },
  } = useApi('Dispatch')
  const {
    getPlanRecordPages,
    recordPages,
    total,
    pageLoading,
    exportPlanRecord,
    exportLoading,
    deletePlanRecord,
    endPlan,
  } = useRecordApi()

  const [searchForm] = Form.useForm()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    getQueryParams()
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    getPlanRecordPages({ ...page, ...queryParams, projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, projectId, queryParams])

  const onExport = () => {
    exportPlanRecord({ projectId, ...queryParams })
  }

  const onDelete = async (record: (typeof recordPages)[0]) => {
    const code = await deletePlanRecord({ recordId: record.recordId })
    if (code !== 200) {
      return
    }
    if (recordPages.length === 1 && page.pageNum > 1) {
      setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
    } else {
      setPage((p) => ({ ...p }))
    }
  }

  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<(typeof recordPages)[0]>()

  const onDetail = (record: (typeof recordPages)[0]) => {
    console.log(record)
    setShowDetail(true)
    setDetailData({
      ...record,
      devicePosition: `${record.areaName ?? ''}${record.buildingName ?? ''}${
        record.floorName ?? ''
      }${record.devicePosition}`,
    })
  }

  const navigate = useNavigate()

  const onExecute = (record: (typeof recordPages)[0]) => {
    console.log(record)
    navigate(`${location.pathname}/${record.recordId}`, {
      state: {
        ...record,
        projectId,
        projectName,
        devicePosition: `${record.areaName ?? ''}${record.buildingName ?? ''}${
          record.floorName ?? ''
        }${record.devicePosition}`,
      },
    })
  }

  const [modal, contextHolder] = Modal.useModal()

  const onEnd = (record: (typeof recordPages)[0]) => {
    console.log(record)
    modal.confirm({
      title: '结束选中预案, 是否继续?',
      centered: true,
      onOk: async () => {
        const code = await endPlan({ recordId: record.recordId })
        if (code === 200) {
          setPage((p) => ({ ...p }))
        }
      },
    })
  }

  const onAction = (actionType: string, record: (typeof recordPages)[0]) => {
    switch (actionType) {
      case 'delete':
        onDelete(record)
        break
      case 'detail':
        onDetail(record)
        break
      case 'execute':
        onExecute(record)
        break
      case 'end':
        onEnd(record)
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['execute', 'detail', 'delete', 'end'],
    fixed: 'right',
    width: 120,
    showCount: 4,
    onClick: onAction,
    disabled: (actionType, record: (typeof recordPages)[0]) => {
      return (actionType === 'end' || actionType === 'execute') && record.reserveStatus === 2
    },
  })

  return (
    <Main>
      <ProjectSelect
        value={projectId}
        onChange={(v, n) => {
          setProjectId(v)
          setProjectName(n)
        }}
      />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" loading={exportLoading} onClick={onExport}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="recordId"
        columns={columns}
        dataSource={recordPages}
        total={total}
        loading={pageLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <Detail visible={showDetail} onClose={() => setShowDetail(false)} data={detailData} />
      {contextHolder}
    </Main>
  )
}
export default PlanRecord
