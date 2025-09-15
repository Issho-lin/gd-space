/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:03:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Table, Form, FuncButton, Modal } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import FilterForm from './filter'
import AddForm from './add'
import CheckForm from './check'
import Detail from './detail'
import dayjs from 'dayjs'
import Main from '@/layouts/main'

const Check: React.FC = () => {
  const {
    StashCheck: { useInventoryPlanApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    inventoryPlanPages,
    fetchInventoryPlanPages,
    addOrUpdataInventoryPlan,
    dispathcDeleteMaterial,
    dispathStartInventoryPlan,
  } = useInventoryPlanApi()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const filtersParams = useMemo(() => {
    return {
      ...filters,
      timeRange: undefined,
      createStartTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      createEndTime: filters.timeRange
        ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD')
        : undefined,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchInventoryPlanPages({ ...page, ...filtersParams })
  }, [fetchInventoryPlanPages, filtersParams, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()

  const [editData, setEditData] = useState<number>()

  const [checkVisible, setCheckVisible] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)

  const [detailData, setDetailData] = useState<any>()

  const onCheckCancel = useCallback(() => {
    setCheckVisible(false)
    setDetailData(undefined)
  }, [])

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setDetailData(undefined)
  }, [])

  const [modal, contextHolder] = Modal.useModal()

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'detail') {
        setDetailData(record)
        setDetailVisible(true)
        return
      }
      if (type === 'start') {
        modal.confirm({
          title: '启动盘点计划后，禁止出入库操作，是否确认启动？',
          centered: true,
          onOk: async () => {
            return await dispathStartInventoryPlan({ id: record.id }, () => {
              fetchList()
            })
          },
        })
        return
      }
      if (type === 'check') {
        setDetailData(record)
        setCheckVisible(true)
        return
      }
      if (type === 'edit') {
        setAddVisible(true)
        addForm.setFieldsValue({
          ...record,
          startDate: dayjs(record.startDate),
          endDate: dayjs(record.endDate),
        })
        setEditData(record)
        return
      }
      if (type === 'delete') {
        modal.confirm({
          title: `是否确认删除${record.planName}？`,
          centered: true,
          onOk: async () => {
            return await dispathcDeleteMaterial({ id: record.id }, () => {
              fetchList()
            })
          },
        })
        return
      }
    },
    [addForm, dispathStartInventoryPlan, dispathcDeleteMaterial, fetchList, modal],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'delete', 'start', 'check', 'edit'],
    fixed: 'right',
    onClick: handleAction,
    width: 140,
    renderCustom: {
      start: (record: any) => (record.planStatus === 0 ? <a>启动</a> : null), //未启动开启启动
      edit: (record: any) => (record.planStatus === 0 ? <a>编辑</a> : null), //未启动可编辑
      delete: (record: any) => (record.planStatus === 0 ? <a>删除</a> : null), //未启动可删除
      check: (record: any) =>
        record.planStatus === 1 &&
        (record.planApproveStatus === null || record.planApproveStatus === 2) &&
        record.isCheckedBy === 1 ? (
          <a>盘点</a>
        ) : null,
      //启动后可盘点（计划状态为进行中，审批状态为null),且必须是盘点人
    },
  })

  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    addForm.resetFields()
    setEditData(undefined)
  }, [addForm])

  const onAddFinish = useCallback(
    (values) => {
      console.log(values, 'onAddFinish')

      addOrUpdataInventoryPlan.run({ ...values }, () => {
        onAddCancel()
        if (values.id) {
          fetchList()
        } else {
          setPage({ pageNum: 1 })
        }
      })
    },
    [addOrUpdataInventoryPlan, fetchList, onAddCancel, setPage],
  )

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            onClick={() => {
              setAddVisible(true)
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={inventoryPlanPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />

      <AddForm
        visible={addVisible}
        form={addForm}
        onClose={onAddCancel}
        onFinish={onAddFinish}
        editData={editData}
        confirmLoading={addOrUpdataInventoryPlan.loading}
      />

      <Detail
        visible={detailVisible}
        onClose={onDetailCancel}
        data={detailData}
        fetchList={fetchList}
      />

      <CheckForm
        visible={checkVisible}
        onClose={onCheckCancel}
        data={detailData}
        fetchList={fetchList}
      />
      {contextHolder}
    </Main>
  )
}
export default Check
