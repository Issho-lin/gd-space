/*
 * @Author: linqibin
 * @Date: 2022-07-12 15:09:01
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-12 15:12:25
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect } from 'react'
import MiniPie from './miniPie'
import { Icon } from '@/components'
import styles from './card.module.less'
import { useApi } from '@/hooks'

const Card: React.FC<{
  filters: any
}> = ({ filters }) => {
  const { useErrorLogNumAPi } = useApi('BuildingErrorLog')
  const { errorLogNum, fetchErrorLogNum } = useErrorLogNumAPi() // 异常数量统计

  //头部
  const fetchNumStatic = useCallback(() => {
    if (filters.systemProjectId) {
      fetchErrorLogNum({
        systemProjectId: filters?.systemProjectId,
        date: filters?.date,
      })
    }
  }, [fetchErrorLogNum, filters])

  useEffect(() => {
    fetchNumStatic()
  }, [fetchNumStatic])
  return (
    <div className={styles.top}>
      <div className={styles.info}>
        <div className={styles.left}>
          <div className={styles.title}>当天异常数量</div>
          <div className={styles.num}>
            <div className={styles.largeNum}>{errorLogNum?.todayExceptionNum}</div>
            <div>
              {' '}
              {errorLogNum?.todayExceptionNum > errorLogNum?.yesterdayExceptionNum && (
                <Icon name="rising" color="rgba(240, 34, 34, 1)" />
              )}
              {errorLogNum?.todayExceptionNum < errorLogNum?.yesterdayExceptionNum && (
                <Icon name="falling" color="rgba(60, 211, 51, 1)" />
              )}
            </div>
            <div>昨日异常{errorLogNum?.yesterdayExceptionNum}</div>
          </div>
        </div>
        <div className={styles.right}>
          <MiniPie pieData={errorLogNum?.todayPieData} />
        </div>
      </div>
      <div className={styles.info}>
        <div className={styles.left}>
          <div className={styles.title}>当月异常数量</div>
          <div className={styles.num}>
            <div className={styles.largeNum}>{errorLogNum?.thisMonthExceptionNum}</div>
            <div>
              {' '}
              {errorLogNum?.thisMonthExceptionNum > errorLogNum?.lastMonthExceptionNum && (
                <Icon name="rising" color="rgba(240, 34, 34, 1)" />
              )}
              {errorLogNum?.thisMonthExceptionNum < errorLogNum?.lastMonthExceptionNum && (
                <Icon name="falling" color="rgba(60, 211, 51, 1)" />
              )}
            </div>
            <div>上月异常{errorLogNum?.lastMonthExceptionNum}</div>
          </div>
        </div>
        <div className={styles.right}>
          <MiniPie pieData={errorLogNum?.thisMonthPieData} />
        </div>
      </div>
    </div>
  )
}
export default Card
