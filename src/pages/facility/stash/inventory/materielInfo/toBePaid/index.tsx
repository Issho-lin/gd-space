/*
 * @Author: linqibin
 * @Date: 2023-07-28 10:51:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:49:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, Modal, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Form, message } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import SearchForm from './search'

const ToBePaid: React.FC = () => {
  const {
    StashToBePaid: { useToBePaidApi },
  } = useApi('Facility')
  const {
    getBorrowMaterialPages,
    total,
    loading,
    borrowMaterialPages,
    exportBorrowMaterial,
    confirmBorrowMaterial,
    remindBorrowMaterial,
  } = useToBePaidApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [expectedReturnStartDate, expectedReturnEndDate] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      expectedReturnStartDate,
      expectedReturnEndDate,
      time: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getBorrowMaterialPages({
      ...queryParams,
      ...page,
    })
  }, [queryParams, page, getBorrowMaterialPages])

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])

  const [modal, contextHolder] = Modal.useModal()

  const onAction = (type: string, record: (typeof borrowMaterialPages)[0]) => {
    if (type === 'wmgp') {
      modal.confirm({
        title: '是否确认提醒借用人尽快归还借用的物料',
        centered: true,
        onOk: async () => {
          return await remindBorrowMaterial.runAsync(
            {
              ids: [record.id],
            },
            () => {
              setPage((p) => ({ ...p }))
            },
          )
        },
      })
    } else if (type === 'returned') {
      modal.confirm({
        title: '是否确认已归还物料',
        centered: true,
        onOk: async () => {
          return await confirmBorrowMaterial.runAsync(
            {
              id: record.id,
            },
            () => {
              setPage((p) => ({ ...p }))
            },
          )
        },
      })
    }
  }

  const onExport = () => {
    exportBorrowMaterial.run(queryParams)
  }

  const onFunction = (type: string) => {
    if (type === 'batchWmgp') {
      if (!selectedRowKeys.length) {
        message.info('请选择要催还的物料')
        return
      }
      modal.confirm({
        title: '是否确认提醒借用人尽快归还借用的物料',
        centered: true,
        onOk: async () => {
          return await remindBorrowMaterial.runAsync(
            {
              ids: selectedRowKeys,
            },
            () => {
              setPage((p) => ({ ...p }))
            },
          )
        },
      })
    } else if (type === 'export') {
      onExport()
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['wmgp', 'returned'],
    fixed: 'right',
    width: 140,
    onClick: onAction,
  })
  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export', 'batchWmgp']}
            onClick={onFunction}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportBorrowMaterial.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={borrowMaterialPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys,
          onChange: setSelectedRowKeys as any,
        }}
      />
      {contextHolder}
    </>
  )
}
export default ToBePaid
