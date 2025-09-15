/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:43:34
 * @Description:仓库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, Table, Form, FuncButton, Button } from '@/components'
import { useApi, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { useColumns } from './const'
import AddForm from './add'
import { withImport } from '@/hoc'

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const Unit: React.FC = () => {
  const {
    StashUnit: { useUnitApi },
  } = useApi('Facility')
  const { total, loading, unitPages, fetchUnitPages, dispatchAddOrUpdataUnit, dispathcDeleteUnit } =
    useUnitApi()

  //列表
  const { page, pageNum, pageSize, setPage } = useTable()

  useEffect(() => {
    fetchUnitPages({ ...page })
  }, [fetchUnitPages, page])

  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()
  const [editId, setEditId] = useState()

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'edit') {
        setAddVisible(true)
        addForm.setFieldsValue(record)
        setEditId(record.id)
        return
      }
      if (type === 'delete') {
        dispathcDeleteUnit({ id: record.id }, () => {
          if (unitPages.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setPage((p) => ({ ...p }))
          }
        })
        return
      }
    },
    [addForm, dispathcDeleteUnit, page, setPage, unitPages?.length],
  )

  // 启用/禁用开关
  const onNumChange = useCallback(
    (record: any, checked: number) => {
      console.log(record, checked)
      dispatchAddOrUpdataUnit.runAsync({ ...record, allowDecimal: !checked ? 1 : 0 }).then(() => {
        fetchUnitPages({ ...page })
      })
    },
    [dispatchAddOrUpdataUnit, fetchUnitPages, page],
  )

  const [columns] = useColumns(onNumChange, handleAction)

  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onAddFinish = useCallback(
    (values) => {
      console.log(values)
      dispatchAddOrUpdataUnit.runAsync({ ...values, id: editId }).then(() => {
        onAddCancel()

        if (editId) {
          fetchUnitPages({ ...page })
        } else {
          fetchUnitPages({ ...page, pageNum: 1 })
        }
      })
    },
    [dispatchAddOrUpdataUnit, editId, fetchUnitPages, onAddCancel, page],
  )

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['import', 'add']}
            render={{
              import: (
                <Import
                  module="facilityStashUnit"
                  onSuccess={() => {
                    fetchUnitPages({ ...page, pageNum: 1 })
                  }}
                />
              ),
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => {
                    setAddVisible(true)
                    addForm.setFieldsValue({ allowDecimal: 0 })
                  }}
                >
                  新增
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        columns={columns}
        dataSource={unitPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading || dispatchAddOrUpdataUnit.loading}
      />

      <AddForm
        visible={addVisible}
        form={addForm}
        onClose={onAddCancel}
        onFinish={onAddFinish}
        editId={editId}
        confirmLoading={dispatchAddOrUpdataUnit.loading}
      />
    </>
  )
}
export default Unit
