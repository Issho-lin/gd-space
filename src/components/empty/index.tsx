/*
 * @Author: linqibin
 * @Date: 2022-03-01 15:25:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-01 14:13:29
 * @Description: 暂无数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Empty } from 'antd'
import styles from './index.module.less'
import empty_light from '@/assets/img/common/empty.png'
import empty_dark from '@/assets/img/common/empty_dark.png'
import { useStyleStore } from '@store/style'
import { useMemo } from 'react'

const _Empty: React.FC<{
  width?: number
  height?: number
  style?: React.CSSProperties
  description?: React.ReactNode
}> = ({ width, height, style, description }) => {
  const theme = useStyleStore(state => state.theme)

  const image = useMemo(() => {
    if (theme === 'dark') {
      return empty_dark
    }
    return empty_light
  }, [theme])

  return (
    <div className={styles['empty-container']} style={style}>
      <Empty imageStyle={{ width, height }} description={description} image={image}/>
    </div>
  )
}
export default _Empty
