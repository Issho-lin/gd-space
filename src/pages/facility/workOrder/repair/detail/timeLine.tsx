/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-26 09:20:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResWorkOrderTrack } from '@/api/facility/workOrder/pool'
import { Empty, PreviewImg } from '@/components'
import { CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'
import { Space, Timeline } from 'antd'
import dayjs from 'dayjs'
import { BUSINESS_CODE_ENUM } from '../../common/const'
import styles from './timeLine.module.less'
import { useUserStore } from '@store/user'

interface IP {
  data: ResWorkOrderTrack['workOrderTrackInfoVOList']
  current?: ResWorkOrderTrack['currentHandler']
  // imagePath?: string
}

const WorkOrderTimeLine: React.FC<IP> = ({ data, current }) => {
  const imagePath = useUserStore((state) => state.imagePath)

  if (!data.length && !current) {
    return <Empty style={{ marginTop: 40 }} />
  }
  return (
    <div className={styles['time-line']}>
      <Timeline>
        {!!current && (
          <Timeline.Item color="orange" dot={<ClockCircleOutlined />}>
            <div className={styles.title}>{current.businessName} </div>
            <div>当前处理人：{current.currentHandler}</div>
          </Timeline.Item>
        )}
        {data.map((item, index) => (
          <Timeline.Item
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            color={item.businessCode === BUSINESS_CODE_ENUM.GD_CLOSED ? 'gray' : 'green'}
            dot={
              !current &&
              (item.businessCode === BUSINESS_CODE_ENUM.GD_END ||
                item.businessCode === BUSINESS_CODE_ENUM.GD_CLOSED) ? (
                <CheckCircleOutlined />
              ) : null
            }
          >
            <div className={styles.title}>
              {item.businessName}{' '}
              <span className={styles.time}>
                {dayjs(item.createTime).format('YYYY-MM-DD HH:mm:ss')}
              </span>
            </div>
            <div>操作：{item.operate}</div>
            <div>操作人： {item.userName}</div>
            <div>
              补充说明：{item.handleDesc}
              <br />
              <Space style={{ flexWrap: 'wrap', marginTop: 10 }}>
                {item.handleAttachmentList.map((o) => (
                  <PreviewImg key={o.filePath} src={imagePath + o.filePath} />
                ))}
              </Space>
            </div>
          </Timeline.Item>
        ))}
      </Timeline>
    </div>
  )
}
export default WorkOrderTimeLine
