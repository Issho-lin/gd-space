/*
 * @Author: linqibin
 * @Date: 2023-04-18 09:35:57
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-18 14:30:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import RadioCard from './radioCard'
import type { IP } from './radioCard'
import styles from './radioPanel.module.less'

interface IProps {
  name: string
  desc: string
  icon: string
  style?: React.CSSProperties
}

const RadioPanel: React.FC<IP & IProps> = ({ name, desc, icon, style, ...rest }) => {
  return (
    <RadioCard {...rest}>
      <div className={styles.panel} style={style}>
        <Icon name={icon} color="#6B9DF1" size={30} />
        <div className={styles.name}>{name}</div>
        <p className={styles.desc}>{desc}</p>
      </div>
    </RadioCard>
  )
}

export default RadioPanel
