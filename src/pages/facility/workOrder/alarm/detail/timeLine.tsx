import { CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { Timeline } from 'antd'
import dayjs from 'dayjs'
import styles from './timeLine.module.less'

interface IP {
  status: number
}

const WorkOrderTimeLine: React.FC<IP> = ({ status }) => {
  return (
    <div className={styles['time-line']}>
      <Timeline>
        {status === 2 && (
          <Timeline.Item dot={<CloseCircleOutlined />} color="red">
            <div className={styles.title}>
              未完成 <span className={styles.time}>{dayjs().format('YYYY-MM-DD HH:mm:ss')}</span>
            </div>
            <div>当前处理人： 李四</div>
          </Timeline.Item>
        )}
        {status === 1 && (
          <Timeline.Item dot={<CheckCircleOutlined />} color="green">
            <div className={styles.title}>
              已完成 <span className={styles.time}>{dayjs().format('YYYY-MM-DD HH:mm:ss')}</span>
            </div>
            <div>当前处理人： 李四</div>
          </Timeline.Item>
        )}
        <Timeline.Item
          color={status === 3 ? 'orange' : 'green'}
          dot={status === 3 ? <ClockCircleOutlined /> : null}
        >
          <div className={styles.title}>
            待接单 <span className={styles.time}>{dayjs().format('YYYY-MM-DD HH:mm:ss')}</span>
          </div>
          <div>操作人： 张三</div>
          {/* <div>补充说明：等待流程事项审批</div> */}
        </Timeline.Item>
        <Timeline.Item color="green">
          <div className={styles.title}>
            开始 <span className={styles.time}>2023-06-29 12:00:00</span>
          </div>
          <div>操作：发起</div>
          <div>操作人： 林琦彬</div>
          <div>补充说明：发起流程事项审批</div>
        </Timeline.Item>
      </Timeline>
    </div>
  )
}
export default WorkOrderTimeLine
