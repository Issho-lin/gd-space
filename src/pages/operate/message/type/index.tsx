/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:14:30
 * @Description: 消息类型
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { useColumnConfig } from './const'
import { useEffect, useReducer, useState } from 'react'
import AddForm from './add'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const MessageType: React.FC = () => {
  // api
  const { useWorkTypeApi } = useApi('Work')
  const { total, workTypeList, fetchWorkTypeList, saveWorkType, deleteWorkType, loading, confirmLoading } = useWorkTypeApi()
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 查询表单对象
  const [searchForm] = Form.useForm()
  // 查询参数
  const [filters, updateFilters] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  useEffect(() => {
    fetchWorkTypeList({ ...page, ...filters, businessType: 2 })
  }, [fetchWorkTypeList, filters, page])

  /** 查询 */
  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  // 新增弹窗标识
  const [showAdd, setShowAdd] = useState(false)
  // 新增表单对象
  const [addForm] = Form.useForm()
  // 主键id
  const [id, setId] = useState<number>()
  // 点击新增
  const onAdd = () => {
    setShowAdd(true)
    setId(undefined)
  }
  // 点击编辑
  const onEdit = (record: any) => {
    setShowAdd(true)
    setId(record.id)
    addForm.setFieldsValue(record)
  }
  // 点击删除
  const onDelete = (record: any) => {
    deleteWorkType({ id: record.id }, () => {
      setPage((p) => {
        if (p.pageNum > 1 && workTypeList.length === 1) {
          return {
            ...p,
            pageNum: p.pageNum - 1,
          }
        }
        return { ...p }
      })
    })
  }
  // 列表操作
  const onActions = (type: string, record: any) => {
    console.log(type, record)
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      onDelete(record)
    }
  }
  // 启用/禁用开关
  const onSwitch = (record: any) => {
    saveWorkType(
      {
        ...record,
        enableFlag: record.enableFlag === 1 ? 0 : 1,
        businessType: 2,
      },
      () => setPage((p) => ({ ...p })),
    )
  }
  // 列表columns
  const [columns] = useColumnConfig({
    onActions,
    onSwitch,
  })
  // 新增编辑提交
  const onFinish = (values: any) => {
    if (id) {
      saveWorkType(
        {
          ...values,
          id,
          enableFlag: +values.enableFlag,
          businessType: 2,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowAdd(false)
        },
      )
      return
    }
    // 新增
    saveWorkType(
      {
        ...values,
        enableFlag: +values.enableFlag,
        businessType: 2,
      },
      () => {
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
        setShowAdd(false)
      },
    )
  }

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  创建消息类型
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={workTypeList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <AddForm
        title={id ? '编辑消息类型' : '创建消息类型'}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        form={addForm}
        onFinish={onFinish}
        confirmLoading={confirmLoading}
      />
    </Main>
  )
}
export default MessageType
