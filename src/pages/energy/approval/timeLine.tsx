/*
 * @Author: linqibin
 * @Date: 2024-05-14 16:03:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-22 15:08:19
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { Space, Timeline } from 'antd'
import dayjs from 'dayjs'
import styles from './timeLine.module.less'
import type { ResApprovalLog } from '@/api/energy/approval'
import { Empty } from '@components'

interface IP {
  approvalLogs?: ResApprovalLog[]
}

const ApprovalTimeLine: React.FC<IP> = ({ approvalLogs }) => {
  return (
    <div className={styles['time-line']}>
      {!!approvalLogs?.length ? (
        <Timeline>
          {approvalLogs?.map((item, index) => (
            <Timeline.Item
              color={
                index === 0
                  ? item.operateLog === '发起' || item.operateLog === '通过'
                    ? 'green'
                    : item.operateLog === '处理中'
                    ? 'orange'
                    : item.operateLog === '驳回'
                    ? 'red'
                    : 'gray'
                  : 'gray'
              }
              dot={
                item.operateLog === '通过' ? (
                  <CheckCircleOutlined />
                ) : item.operateLog === '处理中' ? (
                  <ClockCircleOutlined />
                ) : item.operateLog === '驳回' || item.operateLog === '撤销' ? (
                  <CloseCircleOutlined />
                ) : null
              }
              key={item.id}
            >
              <Space direction="vertical">
                <div className={styles.title}>
                  <span className={styles.label}>
                    {index === approvalLogs.length - 1 ? '开始' : '普通节点'}{' '}
                  </span>
                  <span className={styles.time}>
                    {item.approvalTime
                      ? dayjs(item.approvalTime).format('YYYY-MM-DD HH:mm:ss')
                      : ''}
                  </span>
                </div>
                <div>
                  <span className={styles.label}>操作</span>
                  {item.operateLog}
                </div>
                <div>
                  <span className={styles.label}>当前处理人</span>
                  {item.handlerName}
                </div>
                {index === approvalLogs.length - 1 && (
                  <div>
                    <span className={styles.label}>补充说明</span>发起流程事项审批
                  </div>
                )}
              </Space>
            </Timeline.Item>
          ))}
        </Timeline>
      ) : (
        <Empty style={{ marginTop: 60 }} />
      )}
    </div>
  )
}
export default ApprovalTimeLine
