/*
 * @Author: linqibin
 * @Date: 2023-07-27 16:19:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:02:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { STATUS_MAP, STATUS_OPTIONS, _columns } from './const'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import AddForm from './add'
import Detail from './detail'
import dayjs from 'dayjs'

const Allot: React.FC = () => {
  const {
    StashAllot: { useStashAllotApi },
    StashScrap: { useStashScrapApi },
  } = useApi('Facility')
  const { getAllotPages, total, allotPages, addAllot, loading } = useStashAllotApi()
  const { getIsInventory } = useStashScrapApi()

  const [searchForm] = Form.useForm()

  const [status, setStatus] = useState<number>()

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [allocationStartDate, allocationEndDate] = (params.allocationDate ?? []).map(
      (item: any) => dayjs(item).format('YYYY-MM-DD'),
    )
    const [submitStartDate, submitEndDate] = (params.submitDate ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      allocationStartDate,
      allocationEndDate,
      submitStartDate,
      submitEndDate,
      allocationDate: undefined,
      submitDate: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getAllotPages({
      ...queryParams,
      ...page,
      allocationStatus: status === -1 ? undefined : status,
    })
  }, [getAllotPages, page, queryParams, status])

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
    setStatus(-1)
    getQueryParams()
  }

  const [showAdd, setShowAdd] = useState(false)

  const [form] = Form.useForm()

  const onAdd = () => {
    setShowAdd(true)
  }

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'allocationStatus',
        title: '状态',
        filters: STATUS_OPTIONS,
        filterVal: status,
        onFilter: setStatus,
        render: (v: number) => STATUS_MAP.get(v),
      },
    ],
  })

  const [editData, setEditData] = useState<any>({})

  const [detailVisible, setDetailVisible] = useState(false)

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setEditData({})
  }, [])

  const onDetail = (_type: string, record: typeof allotPages[0]) => {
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
      storehouseId: values.outStorehouseId,
      materialIds: values.materialList?.map((item: any) => item.materialId),
    })
    if (res === 1) {
      modal.confirm({
        title:
          '你提交的申请中含有正在盘点的物料，点击确定为您加入排队，并请留意后续提醒消息，点击确定生成一条状态为【排队中】的调拨记录',
          centered: true,
        onOk: async () => {
          return await addAllot.runAsync(values, () => {
            setPage((p) => ({ ...p, pageNum: 1 }))
            setShowAdd(false)
          })
        },
      })
    } else {
      addAllot.run(values, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowAdd(false)
      })
    }
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={onAdd}>
                  调拨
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
        dataSource={allotPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <AddForm
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={getIsInventory.loading || addAllot.loading}
      />
      <Detail
        visible={detailVisible}
        onClose={onDetailCancel}
        data={editData}
        fetchList={() => setPage((p) => ({ ...p }))}
      />
      {contextHolder}
    </>
  )
}
export default Allot
