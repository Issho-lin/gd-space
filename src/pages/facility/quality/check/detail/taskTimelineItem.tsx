import type { checkTaskTrajectoryList } from '@/api/facility/quality/check'
import { ClockCircleOutlined, CheckCircleFilled } from '@ant-design/icons'
import { taskStatusOptions } from '../const'
import { Timeline, Image } from 'antd'
import styles from './index.module.less'
import RectifyInfo from './rectifyInfo'
interface IProps {
  item: checkTaskTrajectoryList
  isFirst: boolean
  imagePath: string
  goRepairDetail: (record: checkTaskTrajectoryList) => void
}
const TaskTimeLineItem: React.FC<IProps> = ({ item, isFirst, imagePath, goRepairDetail }) => {
  return (
    <>
      <div className={styles.title}>
        {item?.taskTrajectoryName}{' '}
        {taskStatusOptions.find((status) => status.value === item?.checkTaskStatus)?.label}
        <span className={styles.time}>{item?.operatorTime}</span>
      </div>
      <div>操作人： {item?.operatorName}</div>
      <div>操作记录： {item?.operatorRecord}</div>
      {item?.reviewedByName && <div>审核人： {item?.reviewedByName}</div>}
      {item?.rewardScore && <div>奖励分值： {item?.rewardScore}</div>}
      {item?.followUpName && <div>处理人： {item?.followUpName}</div>}
      {item?.rectifyEndDate && <div>截至日期： {item?.rectifyEndDate}</div>}
      {item?.deductPointsScore && <div>扣分分值： -{item?.deductPointsScore}</div>}
      {!!item?.isRepairWorkOrder && (
        <div>
          发起维修工单： <a onClick={() => goRepairDetail(item)}>维修工单</a>
        </div>
      )}
      {item?.completeDesc && <div className={styles.tail}>关闭原因：{item?.completeDesc}</div>}
      {item?.closeDesc && <div className={styles.tail}>问题描述：{item?.closeDesc}</div>}
      {item?.remark && <div className={styles.tail}>关闭原因：{item?.remark}</div>}

      {item?.uploadPath
        ? JSON.parse(item?.uploadPath).map((p: string) => (
            <div key={p} style={{ margin: '10px' }}>
              <Image width={100} height={100} src={imagePath + p} />
            </div>
          ))
        : null}
      {item?.rectifyInfo && <RectifyInfo info={item.rectifyInfo} imagePath={imagePath} />}
    </>
  )
}
export default TaskTimeLineItem
