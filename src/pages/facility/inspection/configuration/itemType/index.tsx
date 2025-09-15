/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 10:24:45
 * @Description: 巡检基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, Table, Form, FuncButton } from '@/components'
import { useApi, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { QUERY_BASE, useColumns } from './const'
import AddForm from './add'

const InspectionType: React.FC = () => {
  const {
    InspectionType: { useInspectionTypeApi },
  } = useApi('Facility')
  const { total, typePages, fetchInspectionTypePages, loading, createOrUpdateTypeApi, deleteTypeApi } =
    useInspectionTypeApi()
  const { page, pageNum, pageSize, setPage } = useTable()
  useEffect(() => {
    fetchInspectionTypePages({ ...page, ...QUERY_BASE })
  }, [fetchInspectionTypePages, page])
  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()
  const [editId, setEditId] = useState<number>()
  const onDelItem = useCallback(
    (id: number) => {
      const params = { id }
      console.log('删除巡检项', params)
      deleteTypeApi(params, () => {
        if (typePages.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      })
    },
    [deleteTypeApi, page, setPage, typePages?.length],
  )
  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'edit') {
        setAddVisible(true)
        addForm.setFieldsValue(record)
        setEditId(record.id)
        return
      }
      if (type === 'delete') {
        onDelItem(record.id)
        return
      }
    },
    [addForm, onDelItem],
  )
  const [columns] = useColumns(handleAction)
  const onFuncClick = (target: string) => {
    if (target === 'add') {
      setAddVisible(true)
    }
  }
  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])
  const onAddFinish = useCallback(
    (values) => {
      const params = { ...values, id: editId, ...QUERY_BASE }
      console.log('新增OR编辑巡检项', params)
      createOrUpdateTypeApi.runAsync(params).then(() => {
        onAddCancel()
        if (editId) {
          fetchInspectionTypePages({ ...page, ...QUERY_BASE })
        } else {
          fetchInspectionTypePages({ ...page, pageNum: 1, ...QUERY_BASE })
        }
      })
    },
    [createOrUpdateTypeApi, editId, fetchInspectionTypePages, onAddCancel, page],
  )

  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onFuncClick} />} />
      <Table
        columns={columns}
        dataSource={typePages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />
      <AddForm
        visible={addVisible}
        form={addForm}
        onClose={onAddCancel}
        onFinish={onAddFinish}
        editId={editId}
        confirmLoading={createOrUpdateTypeApi.loading}
      />
    </>
  )
}
export default InspectionType
