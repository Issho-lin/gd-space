/*
 * @Author: linqibin
 * @Date: 2023-06-07 16:32:10
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-21 09:36:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back } from '@/components'
import MainWithCard from '@/layouts/withCard'
import { Tabs } from 'antd'
import BasicInfo from './basic'
import OpsInfo from './ops'
import styles from './index.module.less'

const AssetLedgerDetail: React.FC = () => {
  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text="资产信息" />
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.content}>
        <Tabs>
          <Tabs.TabPane tab="基本信息" key="1">
            <BasicInfo />
          </Tabs.TabPane>
          <Tabs.TabPane tab="运维信息" key="2">
            <OpsInfo />
          </Tabs.TabPane>
        </Tabs>
      </div>
    </MainWithCard>
  )
}

export default AssetLedgerDetail
