/* eslint-disable react/no-array-index-key */
/*
 * @Author: linqibin
 * @Date: 2022-03-21 08:48:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:15:25
 * @Description: 智慧门禁-门禁概览-项目信息
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useRef } from 'react'
import Title from './title'
import cx from 'classnames'
import styles from './projectInfo.module.less'

type PropsType = {
  count?: number
  style?: React.CSSProperties
  version?: number
}

const ProjectInfo: React.FC<PropsType> = ({ style, version }) => {
  const listRef = useRef<HTMLUListElement>(null)
  const addressRef = useRef<HTMLUListElement>(null)

  const desc =
    '1＃高层办公，2＃、3＃高层酒店式公寓，3＃顶上4层即25-28层，设为出相型酒店，毛胚交付（公区及户内均不用出图），4＃商业裙房，2层地下室；首层设置有公交站及公共卫生间公建配套。'

  return (
    <div className={styles[`version-${version}`]}>
      <div className={styles.projects} style={style}>
        <div className={styles.icon}>
          <img src={require('@/assets/img/community/project.png')} alt="" />
        </div>
        <ul ref={listRef} className={styles['name-list']}>
          <li className={cx(styles['name-list-item'], {})}>南沙大井村项目地块四商业综合体</li>
        </ul>
      </div>
      <div>
        <Title dot>项目地址：</Title>
        <div className={styles['project-address']}>
          <ul ref={addressRef} className={styles['address-list']}>
            <li className={styles['address-list-item']}>
              <span className={styles.address}>广州市南沙区黄阁镇庐前山南与黄阔大道交汇</span>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <Title dot>项日概述：</Title>
        <div className={styles['project-address']}>
          <ul ref={addressRef} className={styles['address-list']}>
            <li className={styles['address-list-item']}>
              <span className={styles.address} title={desc}>
                {desc}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
export default ProjectInfo
