/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-14 17:53:55
 * @Description: 活动管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import AddModel from './add'

const ApproverSetting: React.FC = () => {
  const {
    ZoneMeetingRoom: { useRoomConfigApi },
  } = useApi('Zone')
  const {
    getRoomConfigPages,
    total,
    records,
    loading,
    addRoomConfig,
    updateRoomConfig,
    deleteRoomConfig,
  } = useRoomConfigApi()

  const { page, pageNum, pageSize, setPage } = useTable()

  const fetchList = useCallback(() => {
    getRoomConfigPages({
      ...page,
    })
  }, [getRoomConfigPages, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [editId, setEditId] = useState<number>()
  const [isView, setIsView] = useState(false)

  const onCancel = useCallback(() => {
    setShowAdd(false)
    addForm.resetFields()
    setEditId(undefined)
    setIsView(false)
  }, [addForm])

  const onAdd = useCallback(() => {
    setShowAdd(true)
    addForm.resetFields()
    setEditId(undefined)
    setIsView(false)
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      console.log(values, 'onFinish')
      if (!!values.id) {
        //编辑
        updateRoomConfig({ ...values }, () => {
          setPage((p) => ({ ...p }))
          onCancel()
        })
      } else {
        addRoomConfig({ ...values }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          onCancel()
        })
      }
    },
    [addRoomConfig, onCancel, setPage, updateRoomConfig],
  )

  const onDelete = async (record: (typeof records)[0]) => {
    const code = await deleteRoomConfig({ id: record.id })
    if (code !== 200) {
      return
    }
    if (records.length === 1 && page.pageNum > 1) {
      setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
    } else {
      setPage((p) => ({ ...p }))
    }
  }
  const handleAction = (type: string, record: any) => {
    if (type === 'edit' || type === 'detail') {
      setShowAdd(true)
      setEditId(record.id)
      addForm?.setFieldsValue({
        ...record,
        approves: !!record.approves
          ? JSON.parse(record.approves)?.map((item) => {
              return {
                key: item.type + '_' + item.userId,
                id: item.userId,
                name: item.userName,
                type: item.type,
              }
            })
          : [],
      })
    }
    if (type === 'edit') {
      setIsView(false)
      return
    }
    if (type === 'detail') {
      setIsView(true)
      return
    }
    if (type === 'delete') {
      onDelete(record)
      return
    }
  }

  const [columns] = useColumn({
    _columns: _columns,
    actions: ['edit', 'detail', 'delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 120,
    renderCustom: {
      edit: () => <a>设置</a>,
    },
  })

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        columns={columns}
        dataSource={records}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />
      <AddModel
        onFinish={onFinish}
        form={addForm}
        onOk={() => {
          addForm.submit()
        }}
        onCancel={onCancel}
        showModal={showAdd}
        id={editId}
        isView={isView}
      />
    </>
  )
}
export default ApproverSetting
