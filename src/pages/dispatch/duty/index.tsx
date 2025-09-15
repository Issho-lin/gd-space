/*
 * @Author: linqibin
 * @Date: 2024-07-26 16:39:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 14:46:34
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Button, Form, FuncButton, NewTitle, Table } from '@components'
import SearchForm from './search'
import { useApi, useColumn } from '@hooks'
import { _columns } from './const'
import { useEffect, useReducer, useState } from 'react'
import CreateModal from './create'
import ProjectSelect from '../common/project'
import { Modal } from 'antd'
import dayjs from 'dayjs'

const DutyManage: React.FC = () => {
  const {
    DispatchDuty: { useDutyApi },
  } = useApi('Dispatch')
  const {
    getDutyPersonPages,
    dutyPersonPages,
    pageLoading,
    total,
    addDutyPerson,
    addLoading,
    updateDutyPerson,
    updateLoading,
    deleteDutyPerson,
  } = useDutyApi()

  const [searchForm] = Form.useForm()
  const [form] = Form.useForm()

  const [projectId, setProjectId] = useState<number>()
  const [dutyId, setDutyId] = useState<number>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    getDutyPersonPages({
      projectId,
      ...queryParams,
      ...page,
    })
  }, [getDutyPersonPages, page, projectId, queryParams])

  const [showAdd, setShowAdd] = useState(false)

  const onAdd = () => {
    setDutyId(undefined)
    setShowAdd(true)
  }

  const onFinish = (data) => {
    console.log(data)
    if (dutyId) {
      updateDutyPerson({ dutyId, ...data }, () => {
        setPage((p) => ({ ...p }))
        setShowAdd(false)
      })
    } else {
      addDutyPerson(data, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowAdd(false)
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 120,
    onClick: async (actionType, record: (typeof dutyPersonPages)[0]) => {
      if (actionType === 'edit') {
        setDutyId(record.dutyId)
        setShowAdd(true)
        form.setFieldsValue({
          time: [dayjs(record.startTime, 'HH:mm'), dayjs(record.endTime, 'HH:mm')],
          address: record.buildingId
            ? [`area-${record.areaCode}`, `build-${record.buildingId}`]
            : [`area-${record.areaCode}`],
          dutyLeaderId: record.dutyLeaderId,
          dutyLeader: record.dutyLeader,
          telephone: record.telephone,
          personList: record.personList.map((item) => ({
            personId: item.personId,
            personName: item.personName,
            telephone: item.telephone,
          })),
        })
      } else if (actionType === 'delete') {
        await deleteDutyPerson({ dutyIdList: [record.dutyId] })
        if (dutyPersonPages.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      }
    },
  })

  const [modal, contextHolder] = Modal.useModal()
  const onBatchDelete = () => {
    modal.confirm({
      title: '确认删除吗？',
      centered: true,
      onOk: async () => {
        await deleteDutyPerson({ dutyIdList: selectedRowKeys })
        if (dutyPersonPages.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    })
  }

  return (
    <Main>
      <ProjectSelect value={projectId} onChange={setProjectId} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'delete']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增
                </Button>
              ),
              delete: (
                <Button disabled={!selectedRowKeys.length} onClick={onBatchDelete}>
                  批量删除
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
        rowKey="dutyId"
        columns={columns}
        dataSource={dutyPersonPages}
        total={total}
        loading={pageLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowSelection={{
          type: 'checkbox',
          onChange: setSelectedRowKeys as any,
          selectedRowKeys,
        }}
      />
      <CreateModal
        form={form}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        projectId={projectId}
        onFinish={onFinish}
        confirmLoading={addLoading || updateLoading}
        title={dutyId ? '编辑值班人员' : '新增值班人员'}
      />
      {contextHolder}
    </Main>
  )
}
export default DutyManage
