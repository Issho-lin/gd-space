/*
 * @Author: linqibin
 * @Date: 2021-12-27 18:29:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 15:16:47
 * @Description: 带查询图标的文本框，用于查询条件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Input } from 'antd'
import { Icon } from '@/components'
import styles from './query.module.less'
import type { InputProps } from 'antd'
import { useStyleStore } from '@store/style'

const Query: React.FC<
  InputProps & {
    onChange?: (v?: string) => void
  }
> = ({ onChange, width = 308, style, ...props }) => {
  const theme = useStyleStore((state) => state.theme)
  // const [value, setValue] = useState<string>()
  // const handleChange = useCallback(
  //   (e) => {
  //     const { value: v } = e.target
  //     setValue(v)
  //     onChange?.(v)
  //   },
  //   [onChange],
  // )
  return (
    <Input
      prefix={<Icon name="search" color={theme === 'light' ? '#A5A5A5' : '#2F81FE'} />}
      suffix={
        <Icon
          name="close"
          size={13}
          color={theme === 'light' ? '#979797' : '#ffffff'}
          className={styles.suffix}
          onClick={() => {
            // setValue(undefined)
            onChange?.(undefined)
          }}
        />
      }
      // value={value}
      // onChange={handleChange}
      style={{
        width,
        padding: '4px 8px',
        // borderRadius: '4px',
        ...style,
      }}
      onChange={(e) => onChange?.(e.target.value)}
      autoComplete="off"
      {...props}
    />
  )
}
export default Query
