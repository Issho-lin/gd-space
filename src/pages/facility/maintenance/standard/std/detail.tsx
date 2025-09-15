/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 09:37:10
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import cx from 'classnames'
import styles from './detail.module.less'
import { Descriptions, Image } from 'antd'
import { Drawer } from '@/components'
interface IProps {
  visible: boolean
  onClose: () => void
  detailData?: any
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  return (
    <Drawer title="查看" open={visible} onClose={onClose} width={960}>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>保养标准详情</div>
      </h2>
      <Descriptions bordered column={2}>
        <Descriptions.Item label="项目名称" span={2}>
          {detailData?.projectName}
        </Descriptions.Item>
        <Descriptions.Item label="资产品类" span={2}>
          {detailData?.assetClassification ? detailData?.assetClassification.join('/') : null}
        </Descriptions.Item>
        <Descriptions.Item label="标准详情" span={2}>
          {detailData?.content}
        </Descriptions.Item>
      </Descriptions>
      {!!detailData?.images.length && (
        <>
          <h2 className={styles.title}>
            <div className={cx(styles.left)}>图片</div>
          </h2>
          <Image.PreviewGroup>
            {detailData?.images.map((item: string) => (
              <Image key={item} width={200} height={100} src={item} />
            ))}
          </Image.PreviewGroup>
        </>
      )}
    </Drawer>
  )
}
export default Detail
