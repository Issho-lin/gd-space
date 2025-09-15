/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-20 16:45:50
 * @Description: 数据模板管理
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
import Bind from './bind'

const Configuration: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { useTemplateAPi } = useApi('Tool')
  const {
    total,
    templateList,
    fetchTemplateList,
    dispatchAddOrUpdateTemplateList,
    dispatchDeleteTemplateList,
    loading,
    confirmLoading,
  } = useTemplateAPi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({
      pageNum: 1,
    })
  }, [setPage, updateFilters])

  const fetchList = useCallback(() => {
    if (!filters.projectId) return
    fetchTemplateList({
      ...page,
      ...filters,
    })
  }, [filters, fetchTemplateList, page])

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
        dispatchAddOrUpdateTemplateList({ ...values }, () => {
          setPage((p) => ({ ...p }))
          onCancel()
        })
      } else {
        dispatchAddOrUpdateTemplateList({ ...values }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          onCancel()
        })
      }
    },
    [dispatchAddOrUpdateTemplateList, onCancel, setPage],
  )

  const [showBind, setShowBind] = useState(false)

  const onBindClose = useCallback(() => {
    setShowBind(false)
    setEditId(undefined)
  }, [])

  const onDelete = (record: (typeof templateList)[0]) => {
    dispatchDeleteTemplateList({ id: record.id }, () => {
      if (templateList.length === 1 && page.pageNum > 1) {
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
      addForm?.setFieldsValue({ ...record })
    } else if (type === 'delete') {
      onDelete(record)
    } else if (type === 'bind') {
      setEditId(record.id)
      setShowBind(true)
    }
  }

  const [columns] = useColumn({
    _columns: _columns,
    actions: ['edit', 'delete', 'bind'],
    fixed: 'right',
    onClick: handleAction,
    width: 180,
    renderCustom: {
      bind: () => <a>绑定点位</a>,
    },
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
        dataSource={templateList}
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
      <Bind visible={showBind} onClose={onBindClose} id={editId} />
    </Main>
  )
}
export default Configuration
