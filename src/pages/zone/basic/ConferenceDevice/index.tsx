/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-14 15:11:28
 * @Description: 活动管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import AddModel from './add'
import modal from 'antd/es/modal'

const ConferenceDevice: React.FC = () => {
  const {
    ZoneMeetingRoom: { useRoomDeviceApi },
  } = useApi('Zone')
  const {
    getRoomDevicePages,
    total,
    records,
    loading,
    addRoomDevice,
    updateRoomDevice,
    deleteRoomDevice,
    activateRoomDevice,
  } = useRoomDeviceApi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({
      pageNum: 1,
    })
  }, [setPage, updateFilters])

  const fetchList = useCallback(() => {
    getRoomDevicePages({
      ...page,
      ...filters,
    })
  }, [filters, getRoomDevicePages, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [editId, setEditId] = useState<number>()

  const onCancel = useCallback(() => {
    setShowAdd(false)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onAdd = useCallback(() => {
    setShowAdd(true)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      console.log(values, 'onFinish')
      if (!!values.id) {
        //编辑
        updateRoomDevice({ ...values }, () => {
          setPage((p) => ({ ...p }))
          onCancel()
        })
      } else {
        addRoomDevice({ ...values }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          onCancel()
        })
      }
    },
    [addRoomDevice, onCancel, setPage, updateRoomDevice],
  )

  const onInvoke = (record: (typeof records)[0]) => {
    activateRoomDevice({ id: record.id, enableStatus: !record.enableStatus }, () => {
      setPage((p) => ({ ...p }))
    })
  }

  const onDelete = async (record: (typeof records)[0]) => {
    const code = await deleteRoomDevice({ id: record.id })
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
    if (type === 'edit') {
      setShowAdd(true)
      setEditId(record.id)
      addForm?.setFieldsValue({ ...record })
    } else if (type === 'invoke') {
      modal.confirm({
        title: `请确认是否${!!record.enableStatus ? '停用' : '启用'}【${record.deviceName}】？`,
        centered: true,
        onOk: () => {
          onInvoke(record)
        },
      })
    } else if (type === 'delete') {
      onDelete(record)
    }
  }

  const [columns] = useColumn({
    _columns: _columns,
    actions: ['invoke', 'edit', 'delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
    renderCustom: {
      invoke: (record: (typeof records)[0]) => <a>{!!record.enableStatus ? '停用' : '启用'}</a>,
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
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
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
      />
    </>
  )
}
export default ConferenceDevice
