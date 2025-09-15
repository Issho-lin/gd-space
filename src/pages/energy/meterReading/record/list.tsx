/*
 * @Author: linqibin
 * @Date: 2024-08-13 16:38:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-06 14:16:17
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Table } from '@components'
import SearchForm from './search'
import { _columns } from './const'
import { useEffect, useReducer, useState } from 'react'
import { Form } from 'antd'
import { useApi, useColumn } from '@hooks'
import DetailModal from './detail'
import type { METER_TYPE } from '../plan/const'
import dayjs from 'dayjs'
import ApproveModal from './approve'

const RecordList: React.FC<{ meterType: METER_TYPE; projectId?: number }> = ({
  meterType,
  projectId,
}) => {
  const { useMeterRecordApi } = useApi('MeterReadingRecord')
  const { getMeterReadingRecord, loading, records, total, getMeterRecordDetail, detailData } =
    useMeterRecordApi()

  const [searchForm] = Form.useForm()

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = searchForm.getFieldsValue()
    const planMeterTime = time
      ?.map((item, idx) => dayjs(item).format('YYYY-MM-DD ' + (idx === 0 ? '00:00' : '23:59')))
      ?.join('~')
    return {
      ...rest,
      planMeterTime,
      time: undefined,
    }
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
    setSelectedRowKeys([])
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    getMeterReadingRecord({
      ...queryParams,
      ...page,
      meterType,
      projectId,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meterType, queryParams, page, projectId])

  const [showDetail, setShowDetail] = useState(false)
  const [id, setId] = useState<number>()

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: (actionType, record: (typeof records)[0]) => {
      if (actionType === 'detail') {
        setShowDetail(true)
        setId(record.id)
        getMeterRecordDetail({ id: record.id })
      }
      console.log(actionType, record)
    },
  })

  const onApproveSuccess = () => {
    if (!id) return
    getMeterRecordDetail({ id })
    setPage((p) => ({ ...p }))
  }

  const [showApprove, setShowApprove] = useState(false)
  const [form] = Form.useForm()
  const { approvedMeterRecord, confirmLoading } = useMeterRecordApi()
  const onBatchApprove = () => {
    setShowApprove(true)
  }
  const onFinish = (v: any) => {
    console.log(v)
    approvedMeterRecord(
      selectedRowKeys.map((item) => ({
        id: item,
        remark: v.remark,
      })),
      v.approveResult,
    ).then(() => {
      setShowApprove(false)
      setPage((p) => ({ ...p, pageNum: 1 }))
      setSelectedRowKeys([])
    })
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['batchApprove']}
            render={{
              batchApprove: (
                <Button type="primary" disabled={!selectedRowKeys.length} onClick={onBatchApprove}>
                  批量审批
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={records}
        total={total}
        loading={loading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowSelection={{
          type: 'checkbox',
          onChange: setSelectedRowKeys as any,
          selectedRowKeys,
          getCheckboxProps: (record: (typeof records)[0]) => ({
            disabled: record.checkStatus !== 1 || !record.hasCheckPermissions,
          }),
        }}
      />
      <DetailModal
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        data={detailData}
        onSuccess={onApproveSuccess}
      />
      <ApproveModal
        visible={showApprove}
        onClose={() => setShowApprove(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={confirmLoading}
      />
    </>
  )
}
export default RecordList
