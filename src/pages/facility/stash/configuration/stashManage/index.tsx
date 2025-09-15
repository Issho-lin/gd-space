/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:33:47
 * @Description:仓库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, Table, Form, FuncButton } from '@/components'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import { useColumns } from './const'
import AddForm from './add'
import dayjs from 'dayjs'

const StashManage: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    StashManage: { useStashApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    stashPages,
    fetchStashPages,
    dispatchAddOrUpdataStash,
    dispatchDeleteStash,
    dispatchEnableThresholdRemind,
  } = useStashApi()

  //列表
  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    const value = filterForm.getFieldsValue()
    const { time } = value
    const [createStartTime, createEndTime] =
      time?.map((item: any) => dayjs(item).format('YYYY-MM-DD')) || []
    return {
      ...value,
      createStartTime,
      createEndTime,
      time: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    fetchStashPages({ ...page, ...filters })
  }, [fetchStashPages, filters, page])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [setPage, updateFilters])

  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()
  const [editId, setEditId] = useState()
  const [editedData, setEditedData] = useState()

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'edit') {
        setAddVisible(true)
        addForm.setFieldsValue(record)
        setEditedData(record)
        setEditId(record.id)
        return
      }

      if (type === 'delete') {
        dispatchDeleteStash({ id: record.id }).then(() => {
          fetchStashPages({ ...page })
        })
        return
      }
    },
    [addForm, dispatchDeleteStash, fetchStashPages, page],
  )

  // 启用/禁用开关
  const onNumChange = useCallback(
    (record: any, checked: number) => {
      console.log(record, checked)
      dispatchEnableThresholdRemind.runAsync({ id: record.id, thresholdRemind: !checked ? 1 : 0 }).then(
        () => {
          fetchStashPages({ ...page })
        },
      )
    },
    [dispatchEnableThresholdRemind, fetchStashPages, page],
  )

  const [columns] = useColumns(onNumChange, handleAction)

  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    addForm.resetFields()
    setEditId(undefined)
    setEditedData(undefined)
  }, [addForm])

  const onAddFinish = useCallback(
    (values, reset) => {
      console.log(values)
      dispatchAddOrUpdataStash.run(
        {
          ...values,
          id: editId,
        },
        () => {
          onAddCancel()
          reset?.()
          if (editId) {
            fetchStashPages({ ...page })
          } else {
            fetchStashPages({ ...page, pageNum: 1 })
          }
        },
      )
    },
    [dispatchAddOrUpdataStash, editId, fetchStashPages, onAddCancel, page],
  )

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            onClick={() => {
              setAddVisible(true)
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={stashPages}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading || dispatchEnableThresholdRemind.loading}
      />

      <AddForm
        visible={addVisible}
        form={addForm}
        onClose={onAddCancel}
        onFinish={onAddFinish}
        editId={editId}
        projectOptions={projectOptions}
        editedData={editedData}
        confirmLoading={dispatchAddOrUpdataStash.loading}
      />
    </>
  )
}
export default StashManage
