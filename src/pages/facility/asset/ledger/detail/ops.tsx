/*
 * @Author: linqibin
 * @Date: 2023-07-28 17:36:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:53:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table } from '@/components'
import { DatePicker, Radio, Row } from 'antd'
// import Title from '../title'
import { _maintainColumns, _pollingColumns, _repairColumns } from './const'
import { useEffect, useMemo, useState } from 'react'
import { useApi, useLocation } from '@/hooks'
import dayjs from 'dayjs'

const OpsInfo: React.FC = () => {
  const {
    AssetLedger: { useAssetLedgerOpsApi },
  } = useApi('Facility')
  const { getAssetWorkOrderListById, assetWorkOrderList, loading } = useAssetLedgerOpsApi()

  const [time, setTime] = useState<any>(null)

  const {
    query: { id, projectId },
  } = useLocation<{ id: string; projectId: number }>()

  const [type, setType] = useState('1')

  const [startTime, endTime] = useMemo(() => {
    if (!time) {
      return []
    }
    return time.map((item: any) => dayjs(item).format('YYYY-MM-DD'))
  }, [time])

  useEffect(() => {
    if (!id) {
      return
    }
    switch (type) {
      case '1':
        getAssetWorkOrderListById({
          deviceId: id,
          projectId,
          startTime,
          endTime,
        })
        break

      default:
        break
    }
  }, [endTime, getAssetWorkOrderListById, id, projectId, startTime, type])

  const columns = useMemo(() => {
    switch (type) {
      case '1':
        return _repairColumns
      case '2':
        return _pollingColumns
      case '3':
        return _maintainColumns
      default:
        return []
    }
  }, [type])

  const dataSource = useMemo(() => {
    switch (type) {
      case '1':
        return assetWorkOrderList

      default:
        return []
    }
  }, [assetWorkOrderList, type])

  return (
    <>
      {/* <Title name="维修记录" /> */}
      <div style={{ margin: '10px auto 40px', maxWidth: 1280 }}>
        <Row justify="space-between" style={{ marginBottom: 16, marginTop: 16 }}>
          <Radio.Group value={type} onChange={(e) => setType(e.target.value)}>
            <Radio.Button value="1">维修记录</Radio.Button>
            <Radio.Button value="2">巡检记录</Radio.Button>
            <Radio.Button value="3">保养记录</Radio.Button>
          </Radio.Group>
          <DatePicker.RangePicker value={time} onChange={setTime} />
        </Row>
        <Table
          order
          rowKey="id"
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          scrollY={400}
          loading={loading}
        />
      </div>
    </>
  )
}
export default OpsInfo
