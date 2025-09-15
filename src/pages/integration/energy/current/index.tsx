/*
 * @Author: linqibin
 * @Date: 2023-02-14 10:16:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 14:37:56
 * @Description: 集成系统-能耗分析-实时记录
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useTable } from '@/hooks'
import { useCallback, useEffect } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import Main from '@/layouts/main'
const MeterCurrentLog: React.FC = () => {
  const {
    Energy: { useMeterRealTimeRecordApi },
  } = useApi('Integration')
  const { meterRealTimeList, total, fetchMeterRealTimeList, exportMeterRealTimeRecord, loading, exportLoading } =
    useMeterRealTimeRecordApi()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchMeterRealTimeList({
      ...page,
      ...filters,
      // subCategoryId: filters.subCategoryId || 'power_meter',
    })
  }, [fetchMeterRealTimeList, filters, page])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  // 导出
  const handleExport = useCallback(() => {
    exportMeterRealTimeRecord({ ...filters })
  }, [exportMeterRealTimeRecord, filters])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={handleExport} loading={exportLoading}>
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
        columns={_columns}
        dataSource={meterRealTimeList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </Main>
  )
}
export default MeterCurrentLog
