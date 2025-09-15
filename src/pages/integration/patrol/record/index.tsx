/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:37:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 09:56:05
 * @Description: 集成系统-电子巡更-巡更记录
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import FilterForm from './filter'
import { _columns } from './const'
import { useApi, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo } from 'react'
import dayjs from 'dayjs'
import Main from '@/layouts/main'

const PatrolRecord: React.FC = () => {
  const {
    Patrol: { usePatrolRecordApi },
  } = useApi('Integration')
  const { fetchPatrolList, recordList, total, exportPatrolRecord, loading, exportLoading } =
    usePatrolRecordApi()

  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const searchParams = useMemo(() => {
    const { time } = filters
    let keepWatchStartTime, keepWatchEndTime
    if (time?.length) {
      ;[keepWatchStartTime, keepWatchEndTime] = time.map((item: any) =>
        dayjs(item).format('YYYY-MM-DD'),
      )
    }
    return {
      ...filters,
      keepWatchStartTime,
      keepWatchEndTime,
      time: undefined,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchPatrolList({
      pageNum,
      pageSize,
      ...searchParams,
    })
  }, [fetchPatrolList, pageNum, pageSize, searchParams])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleExport = () => {
    exportPatrolRecord({ ...searchParams })
  }

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" loading={exportLoading} onClick={handleExport}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onSearch} />
      </NewTitle>
      <Table
        rowKey="keepWatchId"
        columns={_columns}
        dataSource={recordList}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </Main>
  )
}
export default PatrolRecord
