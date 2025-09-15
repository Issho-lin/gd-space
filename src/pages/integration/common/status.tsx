import { DeviceStatus } from '@/assets/define/const'
import cx from 'classnames'
import styles from './status.module.less'

export const SubDevStatusSpan: React.FC<{
  status: number
  opt?: { value: number; label: string }[]
}> = ({ status, opt = DeviceStatus }) => {
  const { label } = opt.find((item) => `${item.value}` === `${status}`) || {}

  return (
    <span
      className={cx(styles['sub-dev-status'], {
        [styles.green]: `${status}` === '1',
        [styles.yellow]: `${status}` === '0',
        [styles.grey]: `${status}` === '2',
        [styles.red]: `${status}` === '3',
      })}
    >
      {label}
    </span>
  )
}
