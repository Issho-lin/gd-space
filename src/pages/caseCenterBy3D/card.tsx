/*
 * @Author: liuyue
 * @Date: 2024-12-27 09:11:38
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-31 15:28:21
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { CaseCenterBy3D } from '@api'
import styles from './index.module.less'
import { useUserStore } from '@store/user'

const Card: React.FC<{
  item: CaseCenterBy3D.CaseInfo
  gotoDetail: (item: any, type: string) => void
  type: string
}> = ({ item, gotoDetail, type }) => {
  const imagePath = useUserStore((state) => state.imagePath)
  return (
    <div className={styles.card}>
      <img src={imagePath + item.thumbnailUrl} alt="" />
      <div className={styles.subTitle}>{item.caseTitle}</div>
      <div className={styles.introduction}>{item.caseIntroduction}</div>
      <div className={styles.gotoDetail}>
        <p
          onClick={() => {
            gotoDetail(item, type)
          }}
        >
          案例详情
        </p>
      </div>
    </div>
  )
}

export default Card
