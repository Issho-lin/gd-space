/*
 * @Author: linqibin
 * @Date: 2023-02-03 11:30:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:55:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ProjectType } from '@/api/integration/securityIoc'
import styles from './community.vw.module.less'

interface IP {
  data: ProjectType
}
const Community: React.FC<IP> = ({ data }) => {
  return (
    <ul className={styles.list}>
      <li className={styles.item}>项目名称：{data.projectName}</li>
      <li className={styles.item}>
        项目面积：<span className={styles.number}>{(data.projectArea || 0).toLocaleString()}</span>
        <span className={styles.unit}>m²</span>
      </li>
      <li className={styles.item}>项目地址：{data.projectAddress}</li>
    </ul>
  )
}
export default Community
