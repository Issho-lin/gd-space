/*
 * @Author: linqibin
 * @Date: 2024-09-20 11:27:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 09:58:54
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEffect } from 'react'
import styles from './Model2D.module.less'

const Model2D: React.FC<{
  onLoaded?: () => void
  url?: string
}> = ({ onLoaded, url }) => {
  useEffect(() => {
    setTimeout(() => {
      onLoaded?.()
    }, 1000)
  }, [onLoaded])
  return <div className={styles.model_2d} style={url ? { backgroundImage: `url(${url})` } : {}} />
}

export default Model2D
