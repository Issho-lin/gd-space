/*
 * @Author: linqibin
 * @Date: 2023-07-31 15:05:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:41:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import ChangeDate from '../changeDate'
import SearchForm from '../search'
import Supplement from '../supplement'
import Detail from './detail'
import { _columns } from './const'
import { message } from 'antd'
import dayjs from 'dayjs'

const Outside: React.FC = () => {
  const {
    StashWaitFor: { useStashWaitForMaterialOutside },
  } = useApi('Facility')
  const {
    getOutsideMaterialPages,
    total,
    loading,
    outsideMaterialPages,
    exportOutsideMaterial,
    supplementOutsideMaterial,
    batchSupplementOutsideMaterial,
    batchUpdateOutsideMaterialArrivalTime,
  } = useStashWaitForMaterialOutside()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [startDate, endDate] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      startDate,
      endDate,
      time: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  // const [status, setStatus] = useState(-1)

  useEffect(() => {
    getOutsideMaterialPages({
      ...queryParams,
      ...page,
    })
  }, [queryParams, page, getOutsideMaterialPages])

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

  const [showSupplement, setShowSupplement] = useState(false)
  const [showChangeDate, setShowChangeDate] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<(typeof outsideMaterialPages)[0]>()
  const [isBatch, setIsBatch] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState([])

  const [id, setId] = useState<number>()

  const onActions = (type: string, record: (typeof outsideMaterialPages)[0]) => {
    setId(record.id)
    if (type === 'supplement') {
      setShowSupplement(true)
    } else if (type === 'detail') {
      setShowDetail(true)
      setDetailData(record)
    }
  }

  const onExport = () => {
    exportOutsideMaterial.run(queryParams)
  }

  const onFunction = (type: string) => {
    if (type === 'batchSupplement') {
      if (selectedKeys.length === 0) {
        return message.info('请选择需要补充的物料')
      }
      setIsBatch(true)
      setShowSupplement(true)
    } else if (type === 'batchChangeDate') {
      if (selectedKeys.length === 0) {
        return message.info('请选择需要改期的物料')
      }
      setShowChangeDate(true)
    } else if (type === 'export') {
      onExport()
    }
  }

  // const [filterColumns] = useFilters({
  //   _columns: [
  //     ..._columns,
  //     {
  //       key: 'status',
  //       title: '状态',
  //       filters: [],
  //       onFilter: setStatus,
  //       filterVal: status,
  //     },
  //   ],
  // })

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'supplement'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
  })

  const onConfirmSupplement = (isNotifyApplicant: number) => {
    if (!isBatch) {
      if (!id) {
        return
      }
      supplementOutsideMaterial.run(
        {
          id: id,
          isNotifyApplicant,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowSupplement(false)
        },
      )
    } else {
      batchSupplementOutsideMaterial.run(
        {
          ids: selectedKeys,
          isNotifyApplicant,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowSupplement(false)
        },
      )
    }
  }

  const onConfirmChangeDate = (values: any) => {
    batchUpdateOutsideMaterialArrivalTime.run(
      {
        ...values,
        ids: selectedKeys,
      },
      () => {
        setPage((p) => ({ ...p }))
        setShowChangeDate(false)
      },
    )
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            onClick={onFunction}
            code={['export', 'batchSupplement', 'batchChangeDate']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportOutsideMaterial.loading}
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
        dataSource={outsideMaterialPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        loading={loading}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: setSelectedKeys as any,
        }}
      />
      <Supplement
        visible={showSupplement}
        onCancel={() => setShowSupplement(false)}
        isBatch={isBatch}
        total={selectedKeys.length}
        onOk={onConfirmSupplement}
        confirmLoading={supplementOutsideMaterial.loading || batchSupplementOutsideMaterial.loading}
      />
      <ChangeDate
        visible={showChangeDate}
        onCancel={() => setShowChangeDate(false)}
        onOk={onConfirmChangeDate}
        confirmLoading={batchUpdateOutsideMaterialArrivalTime.loading}
      />
      <Detail
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        data={detailData}
        onSuccess={() => setPage((p) => ({ ...p }))}
      />
    </>
  )
}
export default Outside
