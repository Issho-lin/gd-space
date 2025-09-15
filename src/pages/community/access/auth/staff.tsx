/*
 * @Author: linqibin
 * @Date: 2022-02-18 10:29:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 15:31:16
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useImperativeHandle, useMemo } from 'react'
import { useApi } from '@/hooks'
import { staffColumns } from './const'
import FilterForm from './filterForm'
import { useColumns, useSearch } from './hooks'
import { Table, Form } from '@/components'
import { useStaffOperate } from '@/pages/setting/platform/staff/hook'
import OperateForm from '@/pages/setting/platform/staff/operateForm'
import authLayout from './layout'

const StaffAuth: React.ForwardRefRenderFunction<
  any,
  {
    onAction?: (type: string, record: any) => void
  }
> = ({ onAction }, ref) => {
  const { useStaffAPi } = useApi('Staff')
  const { fetchStaffList, staffList, total, loading } = useStaffAPi()

  const { page, setPage, filters, setFilters, handleSearch } = useSearch()

  const [filterForm] = Form.useForm()

  const {
    showModal,
    employeeId,
    avatar,
    form,
    setShowModal,
    orgTree,
    setAvatar,
    setEmployeePhoto,
    handleAdd,
    handleEdit,
    handleDelete,
    onFinish,
    confirmLoading,
  } = useStaffOperate()

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        console.log(record)
        handleEdit(record)
        return
      }
      if (type === 'delete') {
        handleDelete(record, () => {
          if (staffList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((v: any) => ({ ...v }))
          }
        })
        return
      }
      onAction?.(type, record)
    },
    [handleDelete, handleEdit, onAction, page.pageNum, setFilters, setPage, staffList.length],
  )

  const _columns = useMemo(() => {
    const extra = [
      {
        key: 'employeeJob',
        title: '职务',
        ellipsis: true,
        width: 100,
      },
      {
        key: 'nativePlace',
        title: '籍贯',
        ellipsis: true,
        width: 100,
      },
    ]
    return [...staffColumns, ...extra]
  }, [])

  const { columns } = useColumns(_columns, handleAction)

  const fetchList = useCallback(() => {
    fetchStaffList({
      ...page,
      ...filters,
    })
  }, [fetchStaffList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useImperativeHandle(
    ref,
    () => ({
      fetchList,
    }),
    [fetchList],
  )
  return (
    <>
      <FilterForm
        form={filterForm}
        onSearch={handleSearch}
        tree={orgTree}
        onAdd={handleAdd}
        moduleName="staff"
      />
      <Table
        columns={columns}
        dataSource={staffList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <OperateForm
        visible={showModal}
        employeeId={employeeId}
        avatar={avatar}
        form={form}
        onCancel={() => {
          setShowModal(false)
        }}
        confirmLoading={confirmLoading}
        orgTree={orgTree}
        onSuccess={(res, url) => {
          setEmployeePhoto(res)
          setAvatar(url)
        }}
        onFinish={(values) => {
          onFinish(values, fetchList)
        }}
      />
    </>
  )
}
export default authLayout(React.forwardRef(StaffAuth))
