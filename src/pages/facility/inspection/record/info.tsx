import { Modal, Table, Empty } from '@/components'
import { useApi } from '@/hooks'
import { infoCol } from './const'
import type { MaintenanceMonitor } from '@/api/facility'
import { Card, Image } from 'antd'
import styles from './info.module.less'
import cx from 'classnames'
// import { history } from 'umi'
import { useEffect, useMemo, useState } from 'react'
type PropsType = {
  visible: boolean
  onClose: () => void
  taskId?: number
}
const Info: React.FC<PropsType> = ({ visible, onClose, taskId }) => {
  // @ts-ignore
  const [infoValues, setInfoValues] = useState<MaintenanceMonitor.ResMaintenanceMonitorrDetail>({})
  const {
    MaintenanceMonitor: { useMaintenceRecordApi },
  } = useApi('Facility')
  const { queryMaintenanceMonitorDetail } = useMaintenceRecordApi()
  // 配置表格操作项
  useEffect(() => {
    if (!taskId) return
    queryMaintenanceMonitorDetail({ id: taskId, bussType: 1 }, (data) => {
      setInfoValues({ ...data })
    })
  }, [taskId, queryMaintenanceMonitorDetail])
  const imagesList = useMemo(() => {
    if (!infoValues?.images) return []
    return infoValues?.images?.split(',').map((item) => `${infoValues.filePath}${item}`)
  }, [infoValues.images, infoValues.filePath])
  const tableData = useMemo(() => {
    const stdItemObj = JSON.parse(infoValues?.stdItem ?? '{}')
    return (infoValues?.itemsStdList ?? []).map((item) => {
      if (item.inputType === 4) {
        return {
          result: stdItemObj[item.id]?.split(',')?.map((r: string) => `${infoValues.filePath}${r}`),
          ...item,
        }
      } else {
        return {
          result: stdItemObj[item.id] ?? '',
          ...item,
        }
      }
    })
  }, [infoValues.itemsStdList, infoValues.stdItem, infoValues.filePath])
  return (
    <Modal footer={null} visible={visible} onCancel={onClose} width={780} title="巡检报告">
      <h2 className={styles.title} style={{ padding: 0 }}>
        <div className={cx(styles.left)}>巡检标准</div>
      </h2>
      <Card>{infoValues?.stdDetail ? <pre>{infoValues?.stdDetail}</pre> : <Empty />}</Card>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>巡检项</div>
      </h2>
      <Table
        rowKey="id"
        columns={infoCol}
        dataSource={tableData}
        pagination={false}
        scrollX={'300px'}
      />
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>拍图</div>
      </h2>
      <Card className={styles.card}>
        <p>{infoValues?.completeDesc}</p>
        {imagesList.length ? (
          <Image.PreviewGroup>
            {imagesList.map((item: string) => (
              <Image key={item} width={100} src={item} />
            ))}
          </Image.PreviewGroup>
        ) : (
          <Empty />
        )}
      </Card>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>异常记录</div>
      </h2>
      <Card>
        {infoValues?.exceptionRecord ? <pre>{infoValues?.exceptionRecord}</pre> : <Empty />}
      </Card>
      {!!infoValues?.isRepairWorkOrder && (
        <>
          <h2 className={styles.title}>
            <div className={cx(styles.left)}>工单详情</div>
          </h2>
          <a
            target="_blank"
            href={`/facilities/workOrder/my/2?id=${infoValues?.repairWorkOrderId}`}
            rel="noreferrer"
          >
            查看工单
          </a>
        </>
      )}
    </Modal>
  )
}
export default Info
