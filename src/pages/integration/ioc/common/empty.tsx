/*
 * @Author: linqibin
 * @Date: 2023-03-16 15:55:27
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-16 15:58:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { requireImage } from '@/utils/tool'
import styles from './empty.vw.module.less'

const Empty: React.FC = () => {
  return (
    <div className={styles.empty}>
      <img src={requireImage('@/assets/img/ioc/empty.png')} alt="" />
      <span className={styles.text}>暂无数据</span>
    </div>
  )
}
export default Empty
