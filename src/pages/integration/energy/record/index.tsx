/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:27:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:25:58
 * @Description: 集成系统-能耗分析-抄表记录
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Form, Button } from '@/components'
import FilterForm from './filter'
import { _columns1 } from './const'
import { useCallback, useEffect, useState } from 'react'
import { Detail } from './detail'
import { useApi, useColumn, useTable } from '@/hooks'
import dayjs from 'dayjs'
import Main from '@/layouts/main'

const MeterReadingRecord: React.FC = () => {
  const {
    Energy: { useMeterReadingRecordApi },
  } = useApi('Integration')
  const {
    total,
    loading,
    meterReadingList,
    meterReadingDetails,
    fetchMeterReadingList,
    exportMeterReadingRecord,
    fetchMeterReadingDetailsList,
    detailLoading
  } = useMeterReadingRecordApi()

  const [visible, setVisible] = useState(false)

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchMeterReadingList({
      ...page,
      ...filters,
      timeRange: undefined,
      startTime: dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD') + ' 00:00:00',
      endTime:
        dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD')
          ? dayjs(filters.timeRange?.[1]).format('YYYY-MM-DD HH:mm:ss')
          : dayjs(filters.timeRange?.[1]).format('YYYY-MM-DD') + ' 23:59:59',
    })
  }, [fetchMeterReadingList, filters, page])

  // 表格操作栏
  const [detailInfo, setDetailInfo] = useState<any>([])
  const handleAction = useCallback(
    (type, record) => {
      if (type === 'detail') {
        console.log(record)
        fetchMeterReadingDetailsList({ deviceId: record.deviceId })
        setDetailInfo([{ ...record }])
        setVisible(true)
        return
      }
    },
    [fetchMeterReadingDetailsList],
  )

  const [columns] = useColumn({
    _columns: _columns1,
    actions: ['detail'],
    fixed: 'right',
    onClick: handleAction,
  })

  const onClose = useCallback(() => {
    setVisible(false)
  }, [])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  // 导出
  const handleExport = useCallback(() => {
    exportMeterReadingRecord.run({
      ...filters,
      timeRange: undefined,
      startTime: dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD') + ' 00:00:00',
      endTime:
        dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD')
          ? dayjs(filters.timeRange?.[1]).format('YYYY-MM-DD HH:mm:ss')
          : dayjs(filters.timeRange?.[1]).format('YYYY-MM-DD') + ' 23:59:59',
    })
  }, [exportMeterReadingRecord, filters])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={handleExport} loading={exportMeterReadingRecord.loading}>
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
        dataSource={meterReadingList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <Detail
        visible={visible}
        onClose={onClose}
        data={meterReadingDetails}
        detailInfo={detailInfo}
        loading={detailLoading}
      />
    </Main>
  )
}
export default MeterReadingRecord
