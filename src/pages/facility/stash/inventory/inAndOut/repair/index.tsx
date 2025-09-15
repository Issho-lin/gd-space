/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 09:45:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Table, Form, FuncButton, Button } from '@/components'
import { _columns, filtersOptions } from './const'
import { useApi, useColumn, useFilters, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import FilterForm from './filter'
import Detail from './detail'
import dayjs from 'dayjs'

const Repair: React.FC = () => {
  const {
    StashRepair: { useRepairApi },
  } = useApi('Facility')
  const { total, repairPages, fetchRepairPages, exportRepair, loading } = useRepairApi()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [status, setStatus] = useState<number>()

  //详情
  const [detailId, setDetailId] = useState<number>()

  const filtersParams = useMemo(() => {
    console.log(filters)

    return {
      ...filters,
      timeRange: undefined,
      startDate: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endDate: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchRepairPages({
      ...page,
      ...filtersParams,
      processStatus: status === -1 ? undefined : status,
    })
  }, [fetchRepairPages, filtersParams, page, status])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onExport = useCallback(() => {
    exportRepair.run({ ...filtersParams })
  }, [exportRepair, filtersParams])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
    setStatus(-1)
  }, [setPage, updateFilters])

  const [detailVisible, setDetailVisible] = useState(false)

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setDetailId(undefined)
  }, [])

  const handleAction = useCallback((type: string, record: any) => {
    if (type === 'detail') {
      setDetailId(record.id)
      setDetailVisible(true)
      return
    }
  }, [])

  // 配置表格过滤项
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'processStatus',
        title: '状态',
        ellipsis: true,
        filters: filtersOptions,
        // fixed: 'right',
        onFilter: (v: number) => {
          setStatus(v !== -1 ? v : undefined)
          updateFilters()
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => {
          return filtersOptions.find((item) => item.value === text)?.label
        },
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['detail'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportRepair.loading}
                >
                  导出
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
        dataSource={repairPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <Detail
        visible={detailVisible}
        onClose={onDetailCancel}
        id={detailId}
        fetchList={fetchList}
      />
    </>
  )
}
export default Repair
