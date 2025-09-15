import { Modal, Table } from '@/components'
import { useApi, useColumn, useResize } from '@/hooks'
import { reportCol } from './const'
import { useCallback, useEffect, useState } from 'react'
import type { MaintenanceMonitor } from '@/api/facility'
import Info from './info'
type PropsType = {
  visible: boolean
  onClose: () => void
  id?: number
}
const Report: React.FC<PropsType> = ({ visible, onClose, id }) => {
  const [size] = useResize()
  const [taskId, setTaskId] = useState<number>()
  const [show, setShow] = useState<boolean>(false)
  const {
    MaintenanceMonitor: { useMaintenceRecordApi },
  } = useApi('Facility')
  const { queryMaintenanceMonitorTaskPages, monitorTaskPages } = useMaintenceRecordApi()
  const fetchList = useCallback(async () => {
    if (!id) return
    return await queryMaintenanceMonitorTaskPages({
      inspectionTaskId: id,
    })
  }, [queryMaintenanceMonitorTaskPages, id])
  useEffect(() => {
    if (!id) return
    fetchList()
  }, [fetchList, id])
  // 配置表格操作项
  const [columns] = useColumn({
    _columns: reportCol,
    width: size < 1800 ? 110 : 85,
    actions: ['overview'],
    onClick: (_action: string, record: MaintenanceMonitor.ResMaintenanceMonitorrTaskPages) => {
      setTaskId(record.id)
      setShow(true)
    },
    fixed: 'right',
  })
  return (
    <Modal footer={null} visible={visible} onCancel={onClose} width={980} title="巡检点列表">
      <Table
        rowKey="id"
        columns={columns}
        dataSource={monitorTaskPages}
        pagination={false}
        scrollY={'500px'}
      />
      <Info visible={show} onClose={() => setShow(false)} taskId={taskId} />
    </Modal>
  )
}
export default Report
