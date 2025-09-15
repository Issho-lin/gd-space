/*
 * @Author: linqibin
 * @Date: 2022-06-21 10:08:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 14:30:10
 * @Description: svg
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { requireImage } from '@/utils/tool'
import React from 'react'

type TP = {
  name: string
  className?: string
}

const SvgImg: React.FC<TP> = React.memo((props) => {
  return (
    // <img src={require(`@/assets/img/svg/${props.name}.svg`)} className={props.className} alt="" />
    <img src={requireImage(`/src/assets/img/svg/${props.name}.svg`)} className={props.className} alt="" />
  )
})
export default SvgImg
