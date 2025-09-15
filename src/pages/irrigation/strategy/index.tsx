/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:35:22
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-04 09:38:17
 * @Description: 集成系统-智能照明-自控策略
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import AddForm from './add'
import DetailForm from './detail'
import FilterForm from './filter'
import { useApi } from '@/hooks'
import type { StrategyListType } from '@/api/integration/lighting'
import dayjs from 'dayjs'
import { message } from 'antd'
import Main from '@/layouts/main'

const IrrigationStrategy: React.FC = () => {
  const { useIrrigationStrategyApi } = useApi('Irrigation')
  const {
    getStrategyList,
    total,
    strategyList,
    loading,
    dispatchAddStrategy,
    dispatchUpdateStrategy,
    dispatchDelStrategy,
  } = useIrrigationStrategyApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const fetchList = useCallback(() => {
    getStrategyList({
      ...page,
      ...filters,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [showAdd, setShowAdd] = useState(false)
  const [strategyId, setStrategyId] = useState<number>()
  const [addForm] = Form.useForm()

  const handleAdd = () => {
    setShowAdd(true)
    setStrategyId(undefined)
  }

  const onAddSubmit = (val: any) => {
    let dispatch = dispatchAddStrategy
    if (val.id) {
      // @ts-ignore
      dispatch = dispatchUpdateStrategy
    }
    dispatch.run(
      {
        ...val,
        strategyContent: JSON.stringify(val.strategyContent),
      },
      () => {
        setShowAdd(false)
        setPage({
          pageNum: 1,
        })
      },
    )
  }

  const [showDetail, setShowDetail] = useState(false)
  const [detailForm] = Form.useForm()

  const handleDetail = (record: StrategyListType) => {
    setShowDetail(true)
    detailForm.setFieldsValue({
      strategyName: record.strategyName,
      remark: record.remark,
      strategyContent: record.strategyContentArr,
    })
  }

  const handleEdit = (record: StrategyListType) => {
    setShowAdd(true)
    setStrategyId(record.id)
    addForm.setFieldsValue({
      strategyName: record.strategyName,
      remark: record.remark,
      projectId: record.projectId,
      strategyContent: record.strategyContentArr.map((item) => ({
        dateChoose: item.dateChoose,
        params: item.param.map((p) => ({ ...p, param: dayjs(p.param, 'HH:mm') })),
        chooseData1: item.dateChoose === 'week' ? item.chooseData : undefined,
        chooseData2:
          item.dateChoose === 'custom' ? item.chooseData.map((d) => dayjs(d)) : undefined,
      })),
    })
  }

  const handleDelete = (record: StrategyListType) => {
    if (record.bindStatus === 1) {
      message.info('该策略已绑定回路分组，请先进行解绑')
      return
    }
    dispatchDelStrategy(
      {
        id: record.id,
      },
      () => {
        if (pageNum > 1 && strategyList.length === 1) {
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

  const onAction = (type: string, record: StrategyListType) => {
    switch (type) {
      case 'edit':
        handleEdit(record)
        break
      case 'detail':
        handleDetail(record)
        break
      case 'delete':
        handleDelete(record)
        break

      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'edit', 'delete'],
    fixed: 'right',
    width: 200,
    onClick: onAction,
  })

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
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增策略
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} projectOpt={projectOptions} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={strategyList}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <AddForm
        id={strategyId}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        form={addForm}
        onFinish={onAddSubmit}
        projectOpt={projectOptions}
        confirmLoading={dispatchAddStrategy.loading || dispatchUpdateStrategy.loading}
      />
      <DetailForm visible={showDetail} form={detailForm} onCancel={() => setShowDetail(false)} />
    </Main>
  )
}
export default IrrigationStrategy
