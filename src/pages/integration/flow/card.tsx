import { useEffect, useMemo } from 'react'
import styles from './card.module.less'
import { useApi } from '@/hooks'

// const data = { today: 186207, tomorrow: 320120 }

const Card: React.FC<{ projectId?: number }> = ({ projectId }) => {
  const {
    Flow: { useTodayTomorrowFlowApi },
  } = useApi('Integration')
  const { getTodayTomorrowPassengerFlow, data } = useTodayTomorrowFlowApi()

  useEffect(() => {
    if (projectId) {
      getTodayTomorrowPassengerFlow({ projectId })
    }
  }, [getTodayTomorrowPassengerFlow, projectId])

  const max = useMemo(() => {
    return Math.max(data.today, data.tomorrow)
  }, [data.today, data.tomorrow])

  return (
    <div className={styles.card}>
      <div className={styles.item}>
        <span className={styles.label}>今日实时累计</span>
        {max > 0 && (
          <div
            className={styles.bar}
            style={{ width: (data.today / max) * 303, background: '#ACBCF0' }}
          />
        )}
        <span className={styles.num}>
          {data.today}
          <i className={styles.unit}>人次</i>
        </span>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>昨日全天累计</span>
        {max > 0 && (
          <div
            className={styles.bar}
            style={{ width: (data.tomorrow / max) * 303, background: '#6CD4E5' }}
          />
        )}
        <span className={styles.num}>
          {data.tomorrow}
          <i className={styles.unit}>人次</i>
        </span>
      </div>
    </div>
  )
}
export default Card
