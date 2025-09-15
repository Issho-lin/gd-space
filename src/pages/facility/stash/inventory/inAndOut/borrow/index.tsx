/*
 * @Author: linqibin
 * @Date: 2023-07-27 16:19:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:44:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { STATUS_OPTIONS, _columns } from './const'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import AddForm from './add'
import Detail from './detail'
import dayjs from 'dayjs'

const Borrow: React.FC = () => {
  const {
    StashBorrow: { useMaterialBorrowApi },
    StashScrap: { useStashScrapApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    materialBorrowRecordPages,
    getMaterialBorrowRecordPages,
    saveMaterialBorrowRecord,
  } = useMaterialBorrowApi()
  const { getIsInventory } = useStashScrapApi()

  const [searchForm] = Form.useForm()

  const [status, setStatus] = useState<number>(-1)

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [submitStartTime, submitEndTime] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      submitStartTime,
      submitEndTime,
      time: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    setStatus(-1)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const fetchList = useCallback(() => {
    getMaterialBorrowRecordPages({
      ...page,
      ...queryParams,
      recordStatus: status === -1 ? undefined : status,
    })
  }, [getMaterialBorrowRecordPages, page, queryParams, status])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [showAdd, setShowAdd] = useState(false)

  const [form] = Form.useForm()

  const onAdd = () => {
    setShowAdd(true)
  }

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'recordStatusName',
        title: '状态',
        filters: STATUS_OPTIONS,
        filterVal: status,
        onFilter: setStatus,
      },
    ],
  })

  const [editData, setEditData] = useState<any>({})

  const [detailVisible, setDetailVisible] = useState(false)

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setEditData({})
  }, [])

  const onDetail = (_type: string, record: typeof materialBorrowRecordPages[0]) => {
    setDetailVisible(true)
    setEditData(record)
  }

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: onDetail,
  })

  const [modal, contextHolder] = Modal.useModal()

  const onFinish = async (values: any) => {
    const res = await getIsInventory.runAsync({
      storehouseId: values.storehouseId,
      materialIds: values.borrowMaterials?.map((item: any) => item.materialId),
    })
    if (res === 1) {
      modal.confirm({
        title:
          '你提交的申请中含有正在盘点的物料，点击确定为您加入排队，并请留意后续提醒消息，点击确定生成一条状态为【排队中】的借用记录',
          centered: true,
        onOk: async () => {
          return await saveMaterialBorrowRecord.runAsync(values, () => {
            setPage((p) => ({
              ...p,
              pageNum: 1,
            }))
            setShowAdd(false)
          })
        },
      })
    } else {
      saveMaterialBorrowRecord.run(values, () => {
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
        setShowAdd(false)
      })
    }
  }

  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={materialBorrowRecordPages}
        total={total}
        pageSize={page.pageSize}
        current={page.pageNum}
        onPageChange={setPage}
        loading={loading}
      />
      <AddForm
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={getIsInventory.loading || saveMaterialBorrowRecord.loading}
      />
      <Detail
        visible={detailVisible}
        onClose={onDetailCancel}
        data={editData}
        fetchList={fetchList}
      />
      {contextHolder}
    </>
  )
}
export default Borrow
