/*
 * @Author: liuyue
 * @Date:  2022-03-30 15:00:50
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-19 17:03:54
 * @Description: 智慧安防-实时报警
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Empty, TdWithCopy } from '@/components'
import cx from 'classnames'
import { useEffect, useMemo } from 'react'
import styles from './passScroll.module.less'
import { useApi } from '@hooks'
// import { history } from 'umi'

const PassScroll: React.FC = () => {
  const { useServiceAreaOverviewApi } = useApi('ServiceArea')
  const { carRecord: data, getCarRealTimeRecords } = useServiceAreaOverviewApi()

  useEffect(() => {
    getCarRealTimeRecords()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scrollData = useMemo(() => {
    const arr: typeof data = []
    //10-100 每条0.5

    console.log(data)

    if (data.length <= 5 && data.length !== 0) {
      const copyNum = Math.ceil(10 / data.length)
      for (let i = 0; i < copyNum; i++) {
        arr.push(...data)
      }

      return arr
    } else if (data.length > 50 && data.length !== 0) {
      return [...data.slice(0, 50), ...data.slice(0, 50)]
    } else {
      return [...data, ...data]
    }
  }, [data])

  const speed = useMemo(() => {
    return 1 * scrollData.length
  }, [scrollData])

  if (!data.length) {
    return <Empty />
  }
  return (
    <div className={cx(styles['record-container'])}>
      <ul
        className={styles['record-list']}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {scrollData.map((item, index) => (
          <li
            className={styles.item}
            // eslint-disable-next-line react/no-array-index-key
            key={index}
          >
            <div className={styles.left}>
              <div className={cx(styles.icon, { [styles.out]: item.entryExitType === '驶出' })}>
                {item.entryExitType}
              </div>
              <div>
                <TdWithCopy padding={0}>{item.carNumber}</TdWithCopy>
              </div>
            </div>
            <div className={styles.time}>{item.eventTime}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default PassScroll
