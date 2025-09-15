/*
 * @Author: liuyue
 * @Date:  2024-11-21 16:15:50
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 10:49:17
 * @Description: 收藏图元管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import AddModel from './add'
import Main from '@/layouts/main'

const Primitives: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { useImageCollectAPi } = useApi('Tool')
  const {
    total,
    imageCollectList,
    fetchImageCollectList,
    dispatchAddOrUpdateImageCollect,
    dispatchDeleteImageCollect,
    loading,
    confirmLoading,
  } = useImageCollectAPi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({
      pageNum: 1,
    })
  }, [setPage, updateFilters])

  const fetchList = useCallback(() => {
    if (!filters?.projectId) return
    fetchImageCollectList({
      ...page,
      ...filters,
    })
  }, [filters, fetchImageCollectList, page])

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
        dispatchAddOrUpdateImageCollect({ ...values }, () => {
          setPage((p) => ({ ...p }))
          onCancel()
        })
      } else {
        dispatchAddOrUpdateImageCollect({ ...values }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          onCancel()
        })
      }
    },
    [dispatchAddOrUpdateImageCollect, onCancel, setPage],
  )

  const onDelete = (record: (typeof imageCollectList)[0]) => {
    dispatchDeleteImageCollect({ id: record.id }, () => {
      if (imageCollectList.length === 1 && page.pageNum > 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    })
  }

  const handleAction = (type: string, record: any) => {
    if (type === 'edit') {
      setShowAdd(true)
      setEditId(record.id)
      addForm?.setFieldsValue({ ...record, path: [record.path] })
    } else if (type === 'delete') {
      onDelete(record)
    }
  }

  const [columns] = useColumn({
    _columns: _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 150,
  })

  return (
    <Main>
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
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={imageCollectList}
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
        confirmLoading={confirmLoading}
        projectOptions={projectOptions}
      />
    </Main>
  )
}
export default Primitives
