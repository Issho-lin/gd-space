/*
 * @Author: linqibin
 * @Date: 2023-08-01 15:12:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 10:29:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Drawer, Form, FuncButton, NewTitle, Table, VirtualTable } from '@/components'
import { useApi, useColumn } from '@/hooks'
import dayjs from 'dayjs'
import { useEffect, useMemo, useReducer, useState } from 'react'
import { _columns, _columns2, _columns3 } from './const'
import SearchForm from './search'
import Main from '@/layouts/main'

const OnDuty: React.FC = () => {
  const {
    Scheduling: { useOnDutyRecordApi },
  } = useApi('Facility')
  const { getDutyRecords, dutyRecords, loading, exportDutyRecord } = useOnDutyRecordApi()

  const [searchForm] = Form.useForm()

  //   查询参数
  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [startDay, endDay] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      startDay,
      endDay,
      time: undefined,
    }
  }, {})

  useEffect(() => {
    if (!queryParams.projectId) return
    getDutyRecords(queryParams)
  }, [getDutyRecords, queryParams])

  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<(typeof dutyRecords)[0]['schedulingManageVOList']>(
    [],
  )

  const onActions = (_type: string, record: (typeof dutyRecords)[0]) => {
    console.log(record)
    setShowDetail(true)
    setDetailData(record.schedulingManageVOList)
  }

  const shouldDuty = useMemo(() => {
    if (!Array.isArray(detailData)) {
      return []
    }
    return detailData.filter((item) => !item.isWaitingClockIn)
  }, [detailData])

  const waitDuty = useMemo(() => {
    if (!Array.isArray(detailData)) {
      return []
    }
    return detailData.filter((item) => item.isWaitingClockIn)
  }, [detailData])

  const [innerHeight, getInnerHeight] = useReducer(() => {
    return window.innerHeight
  }, window.innerHeight)

  useEffect(() => {
    window.addEventListener('resize', getInnerHeight)
    return () => {
      window.removeEventListener('resize', getInnerHeight)
    }
  }, [])

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    onClick: onActions,
    width: 100,
  })

  const onExport = () => {
    exportDutyRecord.run(queryParams)
  }

  return (
    <Main>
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
                  loading={exportDutyRecord.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={getQueryParams} />
      </NewTitle>
      <VirtualTable
        rowKey="id"
        columns={columns}
        dataSource={dutyRecords}
        pagination={false}
        scroll={{ y: innerHeight - 300 }}
        bordered
        rowHeight={50}
        loading={loading}
      />
      <Drawer title="值班详情" open={showDetail} onClose={() => setShowDetail(false)} width={800}>
        <div style={{ margin: '40px 0' }}>
          <Table rowKey="id" columns={_columns2} dataSource={shouldDuty} pagination={false} />
        </div>
        <Table rowKey="id" columns={_columns3} dataSource={waitDuty} pagination={false} />
      </Drawer>
    </Main>
  )
}
export default OnDuty
