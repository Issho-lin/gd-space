/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 09:13:25
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import type { MaintenanceStandard } from '@/api/facility'
import { Drawer, Empty } from '@/components'
import cx from 'classnames'
import { Card, Image } from 'antd'
import styles from './detail.module.less'
interface IProps {
  visible: boolean
  onClose: () => void
  detailData?: MaintenanceStandard.ResMaintenanceRecordList
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  return (
    <Drawer title="详情" open={visible} onClose={onClose} width={860}>
      <>
        <h2 className={styles.title}>
          <div className={cx(styles.left)}>改变之前</div>
        </h2>
        <Card>
          {detailData?.updateContentJson?.[0].beforeValue && (
            <pre>{detailData?.updateContentJson?.[0].beforeValue}</pre>
          )}

          <Image.PreviewGroup>
            {detailData?.beforeImages?.map((url: string) => (
              <Image key={url} width={105} height={75} style={{ borderRadius: '8px' }} src={url} />
            ))}
          </Image.PreviewGroup>
          {!detailData?.updateContentJson?.[0].beforeValue && !detailData?.beforeImages && (
            <Empty />
          )}
        </Card>
        <h2 className={styles.title}>
          <div className={cx(styles.left)}>改变之后</div>
        </h2>
        <Card className={styles.card}>
          {detailData?.updateContentJson?.[0].afterValue && (
            <pre>{detailData?.updateContentJson?.[0].afterValue}</pre>
          )}
          <Image.PreviewGroup>
            {detailData?.afterImages?.map((url: string) => (
              <Image key={url} width={105} height={75} style={{ borderRadius: '8px' }} src={url} />
            ))}
          </Image.PreviewGroup>
          {!detailData?.updateContentJson?.[0].afterValue && !detailData?.afterImages && <Empty />}
        </Card>
      </>
    </Drawer>
  )
}
export default Detail
