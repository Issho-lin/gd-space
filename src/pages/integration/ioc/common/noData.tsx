/*
 * @Author: liuyue
 * @Date: 2022-06-09 09:02:46
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-17 17:27:20
 * @Description: 重点区域监控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { requireImage } from '@/utils/tool'
import styles from './noData.vw.module.less'

const NoData: React.FC<{ height: any }> = ({ height }) => {
  return (
    <div className={styles.outer} style={{ height: height }}>
      <div className={styles.noData}>
        <img src={requireImage('@/assets/img/ioc/empty.png')} alt="" />
        <span className={styles.text}>暂无数据</span>
      </div>
    </div>
  )
}
export default NoData
