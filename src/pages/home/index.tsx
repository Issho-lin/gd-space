/*
 * @Author: liuyue
 * @Date: 2023-03-29 11:33:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 15:50:01
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

// import { useModel } from 'umi'
import { useUserStore } from '@store/user'
import styles from './index.vw.module.less'
import { useEffect } from 'react'

const WelComeHome: React.FC = () => {
const userInfo = useUserStore(state => state.userInfo)
const userType = useUserStore(state => state.userType)

useEffect(() => {
    console.log(userType)
}, [userType])
  return (
    <div className={styles.welcome}>
      {/* <div className={styles.logo}>
        <div className={styles.img} />
      </div> */}

      <div className={styles.info}>
        <div className={styles.tip}>
          <div className={styles.top}>WELCOME</div>
          <div className={styles.bottom}>欢迎使用智慧空间操作系统</div>
        </div>

        <div className={styles.user}>
          <span> {userInfo?.realName}</span>，欢迎您！
        </div>
      </div>
    </div>
  )
}

export default WelComeHome
