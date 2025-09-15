/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:10:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-10 11:38:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, PreviewImg } from '@/components'
import styles from './pictures.module.less'

const Pictures: React.FC<{ value?: string[] | string }> = ({ value }) => {
  if (typeof value === 'string') {
    return (
      <ul className={styles['card-list']}>
        <li className={styles.card}>
          {!!value ? (
            <PreviewImg src={value} width={107} height={77} />
          ) : (
            <Icon name="pic" color="#D3E9FB" size={30} />
          )}
        </li>
      </ul>
    )
  }
  return (
    <ul className={styles['card-list']}>
      {value?.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={index} className={styles.card}>
          {!!item ? (
            <PreviewImg src={item} width={107} height={77} />
          ) : (
            <Icon name="pic" color="#D3E9FB" size={30} />
          )}
        </li>
      ))}
    </ul>
  )
}
export default Pictures
