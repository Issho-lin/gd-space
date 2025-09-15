/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-25 14:40:08
 * @Description: 工单类型
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, FuncButton, NewTitle, Table } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useTable } from '@/hooks'
import { useColumns } from './const'
import { Input } from 'antd'
import AddForm from './add'
import Main from '@/layouts/main'

const WorkType: React.FC = () => {
  const { useWorkTypeApi } = useApi('Work')
  const { total, workTypeList, fetchWorkTypeList, saveWorkType, deleteWorkType } = useWorkTypeApi()

  //创建
  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)

  const onAdd = () => {
    setShowAdd(true)
  }

  const [editId, setEditId] = useState()
  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [setPage, updateFilters])

  useEffect(() => {
    fetchWorkTypeList({ ...page, ...filters, businessType: 1 })
  }, [fetchWorkTypeList, filters, page])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        addForm.setFieldsValue(record)
        setEditId(record.id)
        setShowAdd(true)
        return
      }
      if (type === 'delete') {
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
        return
      }
    },
    [addForm, deleteWorkType, setPage, workTypeList.length],
  )

  // 启用/禁用开关
  const onUpChange = useCallback(
    (record: any, checked) => {
      console.log(checked, record, '----')

      saveWorkType(
        {
          ...record,
          enableFlag: record.enableFlag === 1 ? 0 : 1,
          businessType: 1,
        },
        () => {
          onSearch?.()
          setShowAdd(false)
          setEditId(undefined)
        },
      )
    },
    [onSearch, saveWorkType],
  )

  // 配置表格操作栏
  const [columns] = useColumns(onUpChange, handleAction)

  const handleReset = () => {
    filterForm.resetFields()
    onSearch?.()
  }

  // 新增编辑提交
  const onFinish = useCallback(
    (values) => {
      if (editId) {
        saveWorkType(
          { ...values, id: editId, enableFlag: +values.enableFlag, businessType: 1 },
          () => {
            onSearch?.()
            setShowAdd(false)
            setEditId(undefined)
          },
        )
      } else {
        saveWorkType({ ...values, enableFlag: +values.enableFlag, businessType: 1 }, () => {
          onSearch?.()
          setShowAdd(false)
          setEditId(undefined)
        })
      }
    },
    [editId, onSearch, saveWorkType],
  )

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  创建工单类型
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="typeName">
            <Input placeholder="输入工单类型名称查询" style={{ width: 190 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={workTypeList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
      />
      <AddForm
        visible={showAdd}
        onCancel={() => {
          setShowAdd(false)
          setEditId(undefined)
        }}
        form={addForm}
        onFinish={onFinish}
      />
    </Main>
  )
}
export default WorkType
