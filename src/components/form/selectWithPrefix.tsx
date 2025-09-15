/*
 * @Author: linqibin
 * @Date: 2024-07-09 17:22:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-09 17:32:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@components'
import type { SelectProps } from 'antd'
import { Space } from 'antd'
import styles from './selectWithPrefix.module.less'

const SelectWithPrefix: React.FC<SelectProps & { addonBefore?: React.ReactNode }> = ({
  addonBefore,
  ...rest
}) => {
  if (!addonBefore) {
    return <Select {...rest} />
  }
  return (
    <Space.Compact style={{ width: '100%' }}>
      <div className={styles.prefix}>{addonBefore}</div>
      <Select {...rest} />
    </Space.Compact>
  )
}
export default SelectWithPrefix
