/*
 * @Author: linqibin
 * @Date: 2022-12-07 09:27:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 09:58:22
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Dropdown } from 'antd'
import { useCallback } from 'react'
import type { ColorResult } from 'react-color'
import { SketchPicker } from 'react-color'
import styles from './index.module.less'

interface IP {
  value?: string
  onChange?: (hex: string) => void
}

export const ColorBlock: React.FC<{ color?: string }> = ({ color }) => {
  return (
    <div className={styles['color-block']}>
      <div className={styles['color-block-inner']} style={{ backgroundColor: color }} />
    </div>
  )
}

const ColorPicker: React.FC<IP> = ({ value, onChange }) => {
  const handleChange = useCallback(
    (color: ColorResult) => {
      onChange?.(color.hex)
    },
    [onChange],
  )
  return (
    <Dropdown
      dropdownRender={() => <SketchPicker color={value} onChange={handleChange} />}
      trigger={['click']}
    >
      <div className={styles['color-picker-trigger']}>
        <ColorBlock color={value} />
        <span className={styles['color-value']}>{value}</span>
      </div>
    </Dropdown>
  )
}
export default ColorPicker
