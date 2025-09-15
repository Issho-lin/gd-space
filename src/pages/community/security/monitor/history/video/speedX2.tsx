import { Icon } from '@components'
import styles from './speedX2.module.less'
import cx from 'classnames'

interface IProps {
  speed?: number
  onSpeed?: (speed: number, mode: number) => void
}

const SpeedX2: React.FC<IProps> = ({ onSpeed, speed = 1 }) => {
  // const [cur, setCur] = useState(1)

  return (
    <div className={styles.speedX2}>
      <div
        className={cx(styles.icon, { [styles.disabled]: speed <= -4 })}
        title="降低播放速度"
        onClick={() => {
          if (speed <= -4) {
            return
          }
          onSpeed?.(speed === 1 ? speed * -2 : speed < 1 ? speed * 2 : speed * 0.5, -1)
        }}
      >
        <Icon name="speed-reverse" size={20} />
      </div>
      <div className={styles.number}>{speed}x</div>
      <div
        className={cx(styles.icon, { [styles.disabled]: speed >= 4 })}
        title="提升播放速度"
        onClick={() => {
          if (speed >= 4) {
            return
          }
          onSpeed?.(speed === -2 ? speed * -0.5 : speed > -2 ? speed * 2 : speed * 0.5, 1)
        }}
      >
        <Icon name="speed" size={20} />
      </div>
    </div>
  )
}
export default SpeedX2
