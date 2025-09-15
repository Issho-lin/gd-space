import { Badge } from 'antd'
import styles from './taskItem.module.less'
import cx from 'classnames'
interface IProps {
  title: string
  isNew: boolean
  time?: string
}
const TaskItem: React.FC<IProps> = ({ title, isNew, time }) => {
  return (
    <div className={styles.row}>
      <Badge dot={isNew}>
        <div className={styles.avatar}>任务</div>
      </Badge>
      <div className={styles.flex}>
        <p className={cx(styles.title, isNew ? styles.isNew : null)}>{title}</p>
        <p className={styles.time}>{time}</p>
      </div>
    </div>
  )
}
export default TaskItem
