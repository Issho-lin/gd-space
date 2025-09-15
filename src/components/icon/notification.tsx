import { Icon } from '@components'
import styles from './notification.module.less'

const NotificationIcon: React.FC = () => {
  return (
    <span className={styles.notification}>
      <Icon className={styles.icon} name="notification" size={14} />
    </span>
  )
}
export default NotificationIcon
