import { DeviceStatusMap, SwitchStatusMap } from './const'
import cx from 'classnames'
import styles from './status.module.less'

export const DevStatusSpan: React.FC<{
  status: string
}> = ({ status }) => {
  return (
    <span
      className={cx(styles['sub-dev-status'], {
        [styles.green]: status === 'online',
        [styles.yellow]: status === 'notActive',
        [styles.grey]: status === 'offline',
      })}
    >
      {DeviceStatusMap.get(status)}
    </span>
  )
}

export const SwitchStatusSpan: React.FC<{
  status: number
}> = ({ status }) => {
  return (
    <span
      className={cx(styles['switch-status'], {
        [styles.green]: status === 1,
        [styles.grey]: status === 0,
      })}
    >
      {SwitchStatusMap.get(status) || '--'}
    </span>
  )
}
