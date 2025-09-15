/*
 * @Author: linqibin
 * @Date: 2022-02-23 16:59:38
 * @LastEditors: liuyue
 * @LastEditTime: 2022-03-17 15:09:58
 * @Description: 车牌号码输入
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Input, Popover } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import Keyboard from './keyboard'
import { Icon } from '@/components'
import styles from './index.module.less'

type PropsType = {
  style?: React.CSSProperties
  onChange?: (v: string) => void
  value?: string
  placeholder?: string
}

const PlateInput: React.FC<PropsType> = ({ style, value, onChange, placeholder }) => {
  const [visible, setVisible] = useState(false)
  const [_value, setValue] = useState<string>('')

  const handleChange = useCallback(
    (v) => {
      setValue(v)
      onChange?.(v)
    },
    [onChange],
  )

  const handleClose = useCallback((e?: any) => {
    e?.stopPropagation?.()
    setVisible(false)
  }, [])

  useEffect(() => {
    if (value !== undefined) {
      setValue(value)
    }
  }, [value])

  useEffect(() => {
    window.document.addEventListener('click', handleClose)
    return () => {
      window.document.removeEventListener('click', handleClose)
    }
  }, [handleClose])

  return (
    <Popover
      placement="bottom"
      open={visible}
      content={
        <div className={styles.content} onClick={(e) => e.stopPropagation()}>
          <Icon name="close" className={styles.close} onClick={handleClose} />
          <Keyboard value={_value} onChange={handleChange} />
        </div>
      }
      overlayClassName="plate-overlay"
    >
      <Input
        style={{
          width: 308,
          // 隐藏光标
          // color: 'transparent',
          // textShadow: '0 0 0 #000',
          ...style,
        }}
        value={_value}
        onChange={({ target }) => {
          setValue(target.value)
          onChange?.(target.value)
        }}
        onFocus={() => setVisible(true)}
        onClick={(e) => e.stopPropagation()}
        placeholder={placeholder}
        prefix={<Icon name="search" color="#A5A5A5" />}
      />
    </Popover>
  )
}
export default PlateInput
