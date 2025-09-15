/*
 * @Author: linqibin
 * @Date: 2022-03-18 15:37:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-22 17:47:12
 * @Description: 新版本数据统计卡
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './statisCard.module.less'
import icon1 from '@/assets/img/overview/icon-1.png'
import icon2 from '@/assets/img/overview/icon-2.png'
import icon3 from '@/assets/img/overview/icon-3.png'
import icon4 from '@/assets/img/overview/icon-1.svg'
import icon5 from '@/assets/img/overview/icon-2.svg'
import icon6 from '@/assets/img/overview/icon-3.svg'
import { useStyleStore } from '@store/style'

type PropsType = {
  data: {
    key: string
    name: string
    value?: string
    color: string
  }[]
  style?: React.CSSProperties
  valueSize?: number
}

const icons = [icon1, icon2, icon3, icon4, icon5, icon6]

const DataStatis: React.FC<PropsType> = ({ data, style }) => {
  const theme = useStyleStore((state) => state.theme)
  return (
    <div className={styles['data-statis']} style={style}>
      {data.map((item, index) => (
        <div key={item.key} className={styles.item}>
          <img src={icons[index + (theme === 'dark' ? 3 : 0)]} alt="" className={styles.img} />

          <div className={styles.info}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.value}>{item.value || 0}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
export default DataStatis
