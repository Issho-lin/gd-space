/*
 * @Author: linqibin
 * @Date: 2023-01-13 10:50:27
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-15 09:39:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, PreviewImg } from '@/components'
import { take } from 'lodash-es'
import { useMemo } from 'react'
import styles from './image.module.less'

interface IP {
  data: string[]
}

export const Image: React.FC<IP> = ({ data }) => {
  const list = useMemo(() => {
    return take(data, 3)
  }, [data])
  return (
    <div className={styles.row}>
      {list.map((item, idx) => (
        <PreviewImg
          // eslint-disable-next-line react/no-array-index-key
          key={idx}
          width={58}
          height={34}
          borderRadius="4px"
          src={item}
          style={{ marginLeft: idx > 0 ? 20 : 0 }}
        />
      ))}
    </div>
  )
}
export const EmptyImage: React.FC = () => {
  return (
    <div className={styles.row}>
      <div className={styles.col}>
        <Icon name="pic" color="#D3E9FB" size={16} />
      </div>
      <div className={styles.col}>
        <Icon name="pic" color="#D3E9FB" size={16} />
      </div>
      <div className={styles.col}>
        <Icon name="pic" color="#D3E9FB" size={16} />
      </div>
    </div>
  )
}
