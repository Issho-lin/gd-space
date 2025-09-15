/*
 * @Author: linqibin
 * @Date: 2023-05-19 18:08:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 16:00:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useColumn, useApi } from '@/hooks'
import SearchForm from './search'
import { _columns } from './const'
import AddClasses from './add'
import { message } from 'antd'
import dayjs from 'dayjs'
import Main from '@/layouts/main'

const Classes: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    Classes: { useClassesApi },
  } = useApi('Facility')
  const {
    fetchClassesPages,
    classesPages,
    total,
    loading,
    dispathcDeleteClasses,
    dispatchEditClasses,
    dispatchAddClasses,
  } = useClassesApi()

  const [searchForm] = Form.useForm()
  //   查询参数
  const [filters, updateFilters] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  useEffect(() => {
    if (!filters.projectId) {
      return
    }
    fetchClassesPages({
      ...filters,
      ...page,
    })
  }, [fetchClassesPages, filters, page])

  // 新增编辑
  const [showAdd, setShowAdd] = useState(false)
  const [form] = Form.useForm()
  const [id, setId] = useState<number>()
  const [editTime, setEditTime] = useState<boolean>(false)
  //   点击新增
  const onAdd = () => {
    setEditTime(false)
    setShowAdd(true)
    setId(undefined)
  }
  //   点击编辑
  const onEdit = (record: typeof classesPages[0]) => {
    setId(record.id)
    setEditTime(record.isEdit)
    setShowAdd(true)
    const timeSlot = record.classesTimeSlot
      ? record.classesTimeSlot.split('-').map((item) => dayjs(item, 'HH:mm'))
      : undefined
    form.setFieldsValue({
      classesName: record.classesName,
      classesAlias: record.classesAlias,
      classesColour: record.classesColour,
      classesFontColor: record.classesFontColor,
      startTime: timeSlot?.[0],
      endTime: timeSlot?.[1],
      workClockInTime: record.workClockInTime
        ? record.workClockInTime.split('-').map((item) => dayjs(item, 'HH:mm'))
        : undefined,
      closingClockInTime: record.closingClockInTime
        ? record.closingClockInTime.split('-').map((item) => dayjs(item, 'HH:mm'))
        : undefined,
    })
  }

  const onAction = (type: string, record: typeof classesPages[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else {
      dispathcDeleteClasses(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && classesPages.length === 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setPage((p) => ({ ...p }))
          }
        },
      )
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    onClick: onAction,
    width: 120,
    fixed: 'right',
  })

  const onFinish = (value: any) => {
    //  console.log('添加班次', { value })
    const projectId = filters.projectId
    if (!projectId) {
      message.info('缺少项目')
      return
    }
    const projectName = projectOptions.find((item) => item.value === projectId)?.label
    if (id) {
      // 编辑
      dispatchEditClasses.run(
        {
          id,
          projectId,
          projectName,
          ...value,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowAdd(false)
        },
      )
    } else {
      dispatchAddClasses.run(
        {
          ...value,
          projectId,
          projectName,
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
  }
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={onAdd}>
                  新增班次
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} projectList={projectOptions} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={classesPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <AddClasses
        form={form}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        onFinish={onFinish}
        id={id}
        editTime={editTime}
        confirmLoading={dispatchAddClasses.loading || dispatchEditClasses.loading}
      />
    </Main>
  )
}
export default Classes
