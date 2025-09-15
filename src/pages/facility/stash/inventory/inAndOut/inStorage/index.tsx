/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 14:44:27
 * @Description: 入库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, Table, Form, FuncButton, Button, Modal } from '@/components'
import { _columns, inOutBoundStatusOption } from './const'
import { useApi, useColumn, useFilters, useTable, useLocation } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import FilterForm from './filter'
import AddForm from './add'
import Detail from './detail'
import dayjs from 'dayjs'

const InStorage: React.FC = () => {
  const {
    StashInAndOut: { useInOutBoundApi },
    StashScrap: { useStashScrapApi },
  } = useApi('Facility')
  const { query } = useLocation()

  const {
    total,
    inOutBoundPages,
    loading,
    fetchInOutBoundPages,
    addInOutBound,
    dispathcDeletInOutBound,
  } = useInOutBoundApi()
  const { getIsInventory } = useStashScrapApi()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const [inOutBoundStatus, setIsConsumables] = useState(-1)

  const filtersParams = useMemo(() => {
    return {
      ...filters,
      operationType: 1, //入库
      timeRange: undefined,
      startTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endTime: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
      inOutBoundStatus: inOutBoundStatus === -1 ? undefined : inOutBoundStatus,
    }
  }, [filters, inOutBoundStatus])

  const fetchList = useCallback(() => {
    fetchInOutBoundPages({ ...page, ...filtersParams })
  }, [fetchInOutBoundPages, filtersParams, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()

  const [editData, setEditData] = useState<any>({})

  const [detailVisible, setDetailVisible] = useState(false)

  useEffect(() => {
    if (query.active === 'in' && query.operate === 'add') {
      setAddVisible(true)
    }
  }, [query.active, query.operate])

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setEditData({})
  }, [])

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'detail') {
        setDetailVisible(true)
        setEditData(record)
        return
      }
      if (type === 'edit') {
        setAddVisible(true)
        setEditData(record)
        return
      }
      if (type === 'delete') {
        Modal.confirm({
          title: '是否确认删除？',
          onOk: () => {
            dispathcDeletInOutBound({ id: record.id }, () => {
              fetchList()
            })
          },
        })

        return
      }
    },
    [dispathcDeletInOutBound, fetchList],
  )

  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'inOutBoundStatus',
        title: '状态',
        filters: inOutBoundStatusOption,
        filterVal: inOutBoundStatus,
        onFilter: (v: any) => {
          setIsConsumables(v)
        },
        render: (text: number) => {
          return inOutBoundStatusOption.find((item) => item.value === text)?.label
        },
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['detail', 'delete', 'edit'],
    fixed: 'right',
    onClick: handleAction,
    width: 160,
    renderCustom: {
      edit: (record: any) => (record.inOutBoundStatus === 0 ? <a>编辑</a> : null), //草稿可编辑
      delete: (record: any) => (record.inOutBoundStatus === 0 ? <a>删除</a> : null), //草稿可删除
    },
  })

  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    addForm.resetFields()
    setEditData({})
  }, [addForm])

  const [modal, contextHolder] = Modal.useModal()

  const onAddFinish = useCallback(
    async (values) => {
      console.log(values)
      const res = await getIsInventory.runAsync({
        storehouseId: values.storehouseId,
        materialIds: values.materialList?.map((item: any) => item.materialId),
      })
      if (res === 1) {
        modal.confirm({
          title:
            '你提交的申请中含有正在盘点的物料，点击确定为您加入排队，并请留意后续提醒消息，点击确定生成一条状态为【排队中】的入库记录',
          centered: true,
          onOk: async () => {
            return await addInOutBound.runAsync({ ...values }, () => {
              fetchList()
              onAddCancel()
            })
          },
        })
      } else {
        addInOutBound.run({ ...values }, () => {
          fetchList()
          onAddCancel()
        })
      }
    },
    [addInOutBound, fetchList, getIsInventory, modal, onAddCancel],
  )

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  type="primary"
                  onClick={() => {
                    setAddVisible(true)
                  }}
                  icon="add"
                >
                  入库
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={inOutBoundPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />

      <AddForm
        visible={addVisible}
        form={addForm}
        onClose={onAddCancel}
        onFinish={onAddFinish}
        editData={editData}
        confirmLoading={getIsInventory.loading || addInOutBound.loading}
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
export default InStorage
