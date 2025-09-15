/*
 * @Author: linqibin
 * @Date: 2022-06-14 17:25:45
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { Empty, TdWithCopy } from '@/components'
import cx from 'classnames'
import { withLinkAuth } from '@/hoc'
import styles from './openRecord.module.less'
import type { DayOpenRecordType } from '@/api/community/access/overview'

const OpenRecord: React.FC<{
  data: DayOpenRecordType[]
  version?: number
  onHover?: (hover: boolean) => void
}> = ({ data, version = 1, onHover }) => {
  const openData = useMemo(() => {
    const arr: any[] = []
    //10-100 每条0.5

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
    return 1 * openData.length
  }, [openData])

  if (!data.length) {
    return <Empty />
  }
  return (
    <div
      className={cx(styles['record-container'], styles[`version-${version}`])}
      // style={{ justifyContent: data.length > 7 ? 'flex-end' : 'flex-start' }}
      onMouseEnter={() => {
        onHover?.(true)
      }}
      onMouseLeave={() => {
        onHover?.(false)
      }}
    >
      <ul
        className={styles['record-list']}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {openData.map((item, index) => {
          const RecordItem = withLinkAuth(
            <li className={styles.item}>
              <div className={styles.content}>
                <div className={styles.icon}>
                  <div className={cx(styles.status, { [styles.success]: item.openStatus === 1 })}>
                    {item.openStatus === 1 ? '成功' : '失败'}
                  </div>
                </div>
                <div className={styles.desc}>
                  <TdWithCopy padding={0}>
                    {item.devBuildingName ?? ''}&nbsp;{item.userName ?? ''}
                    {item.userSystemForm ? `（ ${item.userSystemForm}）` : ''}
                    {(item.userBuildingName ?? '') + (item.userHouseName ?? '')}&nbsp;&nbsp;
                  </TdWithCopy>
                </div>
              </div>
              <div className={styles.time}>{item.openTime}</div>
            </li>,
          )
          return (
            <RecordItem
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              resCode="community.openRecord"
              url={`/community/access-record?name=${item.userName}`}
            />
          )
        })}
      </ul>
    </div>
  )
}
export default OpenRecord
