/*
 * @Author: linqibin
 * @Date: 2023-01-16 15:51:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-16 15:51:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { TdWithCopy } from '@/components'
import styles from './text.module.less'

const Text: React.FC<{ value?: string }> = ({ value }) => {
  return (
    <div className={styles.ellipsis}>
      <TdWithCopy>{value}</TdWithCopy>
    </div>
  )
}

export default Text
