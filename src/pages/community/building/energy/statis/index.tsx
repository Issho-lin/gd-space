/*
 * @Author: linqibin
 * @Date: 2022-04-28 14:31:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:35:57
 * @Description: 智慧楼控/能耗统计表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import FilterForm from './filter'
import { Form, Table } from '@/components'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { Tabs } from 'antd'
import cx from 'classnames'
import { useApi, useColumn } from '@/hooks'
import { _columns1, _columns2 } from './const'
import styles from './index.module.less'
import dayjs from 'dayjs'
import { Detail } from './detail'

const BuildingEnergyStatis: React.FC = () => {
  const { useEnergyTableAPi, useExportEnergyTableAPi } = useApi('BuildingEnergy')
  const { total, energyTable, fetchEnergyTable } = useEnergyTableAPi()
  const { exportEnergyTable } = useExportEnergyTableAPi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()
  const [select, setSelect] = useState('1')

  const [detailId, setDetailId] = useState()
  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDeTailData] = useState()

  const [filters, updateFilters] = useReducer(() => {
    const format =
      filterForm.getFieldValue('type') === 3
        ? 'YYYY-MM-DD'
        : filterForm.getFieldValue('type') === 2
        ? 'YYYY-MM'
        : 'YYYY'
    return {
      ...filterForm.getFieldsValue(),
      date: dayjs(filterForm.getFieldValue('date'))?.format(format),
    }
  }, {})

  // 列表查询
  const fetchList = useCallback(() => {
    if (filters?.date && filters?.type && filters?.projectId && select) {
      fetchEnergyTable({
        data: {
          ...filters,
          select: parseInt(select, 10),
        },
        baseQueryVO: {
          ...page,
        },
      })
    }
  }, [fetchEnergyTable, filters, page, select])

  // 监听条件查询
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record) => {
      switch (type) {
        case 'detail':
          setDetailId(select === '1' ? record.energyConfigId : record.deviceId)
          setDeTailData(record)
          setShowDetail(true)
          break
        default:
          break
      }
    },
    [select],
  )

  const _columns1s = useMemo(() => {
    return _columns1(filters.type)
  }, [filters])

  const _columns2s = useMemo(() => {
    return _columns2(filters.type)
  }, [filters])

  const [columns1] = useColumn({
    _columns: _columns1s,
    width: 60,
    actions: ['detail'],
    onClick: handleTableAction,
    fixed: 'right',
  })

  const [columns2] = useColumn({
    _columns: _columns2s,
    width: 60,
    actions: ['detail'],
    onClick: handleTableAction,
    fixed: 'right',
  })

  //详情
  const closeDetail = useCallback(() => {
    setShowDetail(false)
    setDetailId(undefined)
    setDeTailData(undefined)
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const selectChange = useCallback((v) => {
    setSelect(v)
  }, [])

  //导出
  const exportTable = useCallback(() => {
    exportEnergyTable({
      data: {
        ...filters,
        select: parseInt(select, 10),
      },
    })
  }, [exportEnergyTable, filters, select])

  return (
    <>
      <FilterForm form={filterForm} onSearch={onSearch} exportTable={exportTable} />
      <Tabs className={cx('custom-tabs', styles.tabs)} defaultActiveKey="1" onChange={selectChange}>
        <Tabs.TabPane key={1} tab="分项统计">
          <Table
            columns={columns1}
            dataSource={energyTable}
            total={total}
            current={page.pageNum}
            pageSize={page.pageSize}
            onPageChange={setPage}
            order
            rowKey={'energyConfigId'}
            scrollX={1250}
          />
        </Tabs.TabPane>
        <Tabs.TabPane key={2} tab="重点设备统计">
          <Table
            columns={columns2}
            dataSource={energyTable}
            total={total}
            current={page.pageNum}
            pageSize={page.pageSize}
            onPageChange={setPage}
            order
            rowKey={'deviceId'}
            scrollX={1250}
          />
        </Tabs.TabPane>
      </Tabs>
      <Detail
        visibility={showDetail}
        onClose={closeDetail}
        select={select}
        filters={filters}
        detailId={detailId}
        detailData={detailData}
      />
    </>
  )
}
export default BuildingEnergyStatis
