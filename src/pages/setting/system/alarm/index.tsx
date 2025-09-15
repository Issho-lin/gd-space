/*
 * @Author:liuyue
 * @Date: 2023-03-22 17:06:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 09:31:06
 * @Description: 告警类型维护
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Table, Form, NewTitle, FuncButton } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { AddForm } from './addForm'
import FilterForm from './filter'
import Main from '@/layouts/main'

const Sms: React.FC = () => {
  const { useAlarmTypeApi } = useApi('Alarm')
  const {
    alarmTypeList,
    // alarmTypeOp,
    total,
    fetchAlarmTypeList,
    dispatchAddOrUpdateAlarmType,
    dispatchDeleteAlarmType,
    // fetchAlarmTypeOp,
    loading,
    confirmLoading,
  } = useAlarmTypeApi()

  // useEffect(() => {
  //   fetchAlarmTypeOp()
  // }, [fetchAlarmTypeOp])

  // const { useFetchProductCategoryOptionsApi } = useApi('Common')
  // const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()

  // useEffect(() => {
  //   fetchProductCategoryOptions()
  // }, [fetchProductCategoryOptions])

  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()

  const [filterForm] = Form.useForm()
  const { page, setPage, filters, updateFilters } = useTable(filterForm)

  const [form] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchAlarmTypeList({ ...filters, ...page })
  }, [fetchAlarmTypeList, filters, page])

  // 新增
  const [addForm] = Form.useForm()

  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setId(record.id)
      setShowModal(true)
      addForm.setFieldsValue({ ...record, categoryName: undefined })
    },
    [addForm],
  )

  // 表格操作
  const handleAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          dispatchDeleteAlarmType({ id: record.id }, () => {
            updateFilters()
            setPage({ pageNum: 1 })
          })
          break

        default:
          break
      }
    },
    [dispatchDeleteAlarmType, handleEdit, setPage, updateFilters],
  )
  // 配置表格操作栏
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    onClick: handleAction,
    width: 110,
    fixed: 'right',
  })

  // 新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateAlarmType({ ...values, id }, () => {
        updateFilters()
        setPage({ pageNum: 1 })
        setShowModal(false)
        addForm.resetFields()
      })
    },
    [addForm, dispatchAddOrUpdateAlarmType, id, setPage, updateFilters],
  )

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    if (!showModal) {
      setId(undefined)
      form.resetFields()
    }
  }, [form, showModal])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            onClick={() => {
              setShowModal(true)
            }}
          />
        }
      >
        <FilterForm
          form={filterForm}
          onSearch={onSearch}
          // alarmTypeOp={alarmTypeOp}
          // categoryOptions={categoryOptions}
        />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={alarmTypeList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        rowKey="id"
        loading={loading}
      />
      <AddForm
        title={id ? '编辑' : '新增'}
        form={addForm}
        visible={showModal}
        onCancel={() => {
          setShowModal(false)
          addForm.resetFields()
        }}
        isEdit={!!id}
        // categoryOptions={categoryOptions}
        onFinish={onFinish}
        confirmLoading={confirmLoading}
      />
    </Main>
  )
}
export default Sms
