/*
 * @Author: linqibin
 * @Date: 2023-02-09 14:24:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 11:15:09
 * @Description: 开放平台-网关配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, NewTitle, FuncButton, Button, Table } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from './filter'
import AddForm from './add'
import { _columns } from './const'
import type { GatewayListType } from '@/api/open/gateway'
import Main from '@/layouts/main'

const Gateway: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useGatewayApi } = useApi('Gateway')
  const { fetchGatewayList, total, gatewayList, dispatchDelGateway, dispatchAddOrEditGateway, loading, confirmLoading } =
    useGatewayApi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const fetchList = useCallback(() => {
    fetchGatewayList({
      ...page,
      ...filters,
    })
  }, [page, filters, fetchGatewayList])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const onSearch = () => {
    setPage({ pageNum: 1 })
    updateFilters()
  }

  const [showAdd, setShowAdd] = useState(false)
  const [id, setId] = useState<number>()
  const [addForm] = Form.useForm()

  const handleAdd = () => {
    setShowAdd(true)
    setId(undefined)
  }

  const onAddSubmit = (values: any) => {
    dispatchAddOrEditGateway(values, () => {
      if (values.id) {
        setPage((p) => ({ ...p }))
      } else {
        setPage({ pageNum: 1 })
      }
      setShowAdd(false)
    })
  }

  const handleEdit = (record: GatewayListType) => {
    setId(record.id)
    setShowAdd(true)
    addForm.setFieldsValue(record)
  }

  const handleDelete = (record: GatewayListType) => {
    dispatchDelGateway(
      {
        id: record.id,
      },
      () => {
        setPage((p) => {
          if (p.pageNum > 1 && gatewayList.length === 1) {
            return {
              ...p,
              pageNum: p.pageNum - 1,
            }
          }
          return { ...p }
        })
      },
    )
  }

  const onAction = (type: string, record: GatewayListType) => {
    switch (type) {
      case 'edit':
        handleEdit(record)
        break
      case 'delete':
        handleDelete(record)
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 120,
    onClick: onAction,
  })
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增网关配置
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} projectOptions={projectOptions} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={gatewayList}
        current={pageNum}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        loading={loading}
      />
      <AddForm
        id={id}
        form={addForm}
        onFinish={onAddSubmit}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        projectOpt={projectOptions}
        confirmLoading={confirmLoading}
      />
    </Main>
  )
}
export default Gateway
