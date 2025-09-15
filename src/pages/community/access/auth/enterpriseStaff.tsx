/*
 * @Author: linqibin
 * @Date: 2022-02-18 10:29:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 16:30:21
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useImperativeHandle, useReducer, useState } from 'react'
import { useApi } from '@/hooks'
import { enterpriseColumns } from './const'
import { useColumns } from './hooks'
import { Table, Form, NewTitle, FuncButton, Button } from '@/components'
import authLayout from './layout'
import CreateModal from '@/pages/zone/employee/create'
import { useCrudEmployee } from '@/pages/zone/employee/hook'
import SearchForm from '@/pages/zone/employee/search'

const EnterpriseStaffAuth: React.ForwardRefRenderFunction<
  any,
  {
    onAction?: (type: string, record: any) => void
  }
> = ({ onAction }, ref) => {
  const {
    ZoneEmployee: { useEmployeeApi },
  } = useApi('Zone')
  const { getEmployeePage, records, total, pageLoading } = useEmployeeApi()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const { onAdd, onDelete, onEdit, onFinish, showModal, form, confirmLoading, setShowModal, id } =
    useCrudEmployee()

  const onActions = async (type: string, record: (typeof records)[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      await onDelete(record, () => {
        if (records.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      })
    } else {
      onAction?.(type, record)
    }
  }

  const { columns } = useColumns(enterpriseColumns, onActions)

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const fetchList = useCallback(() => {
    getEmployeePage({
      ...page,
      ...queryParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams, page])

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
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增员工
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={records}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={pageLoading}
      />
      <CreateModal
        visible={showModal}
        onCancel={() => setShowModal(false)}
        title={id ? '编辑员工' : '新增员工'}
        form={form}
        onFinish={(v) =>
          onFinish(v, (type) => {
            if (type === 'add') {
              setPage((p) => ({ ...p, pageNum: 1 }))
            } else {
              setPage((p) => ({ ...p }))
            }
          })
        }
        confirmLoading={confirmLoading}
      />
    </>
  )
}
export default authLayout(React.forwardRef(EnterpriseStaffAuth))
