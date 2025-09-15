import { Button, Drawer, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { elecHistoryColumns } from './const'
import type { IELHistory } from './control'
import { ControlMeter } from './control'

interface IP {
  visible: boolean
  onCancel?: () => void
  deviceId?: number
}

export const ElectricityHistory: React.FC<IP> = ({ visible, onCancel, deviceId }) => {
  const {
    LightingDevice: { useElectricityMeterApi },
  } = useApi('Lighting')
  const {
    fetchElectricityMeterHistory,
    electricityHistory,
    total,
    loading,
    exportElectricityMeterHistory,
  } = useElectricityMeterApi()
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [date, setDate] = useState()

  useEffect(() => {
    if (!deviceId) return
    fetchElectricityMeterHistory({
      deviceId,
      ...page,
      meterReadingTime: date ? dayjs(date).format('YYYY-MM-DD') : undefined,
    })
  }, [date, deviceId, fetchElectricityMeterHistory, page])
  // 导出数据
  const onExport = () => {
    if (!deviceId) return
    exportElectricityMeterHistory.run({
      meterReadingTime: date ? dayjs(date).format('YYYY-MM-DD') : undefined,
      deviceId,
    })
  }

  const [showMeter, setShowMeter] = useState(false)
  const [serialNumber, setSerialNumber] = useState<string>()
  const [history, setHistory] = useState<IELHistory>()

  // 表格操作
  const onAction = (type: string, record: (typeof electricityHistory)[0]) => {
    // console.log('表格操作')
    if (type === 'overview') {
      setShowMeter(true)
      setSerialNumber(record.serialNumber)
      setHistory({
        hourKwh: record.hourKwh,
        meterReadingTime: record.meterReadingTime,
        areaName: record.areaName,
      })
    }
  }

  // 表格配置
  const [columns] = useColumn({
    _columns: elecHistoryColumns,
    actions: ['overview'],
    onClick: onAction,
    width: 100,
    fixed: 'right',
  })
  return (
    <Drawer open={visible} onClose={onCancel} width={780} title="电表历史记录">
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
                  loading={exportElectricityMeterHistory.loading}
                >
                  导出数据
                </Button>
              ),
            }}
          />
        }
      >
        <DatePicker value={date} onChange={setDate as any} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={electricityHistory}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <ControlMeter
        visible={showMeter}
        onCancel={() => setShowMeter(false)}
        deviceId={deviceId}
        serialNumber={serialNumber}
        history={history}
      />
    </Drawer>
  )
}
