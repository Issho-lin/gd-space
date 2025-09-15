/*
 * @Author: linqibin
 * @Date: 2023-06-15 18:53:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 15:54:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tabs } from 'antd'
// import SpareParts from './spare'
import MaturitySearch from './maturity'
import Main from '@/layouts/main'

const AssetExpire: React.FC = () => {
  return (
    <Main>
      <Tabs>
        {/* <Tabs.TabPane tab="备件更换预警" key="1">
          <SpareParts />
        </Tabs.TabPane> */}
        <Tabs.TabPane tab="资产到期查询" key="2">
          <MaturitySearch />
        </Tabs.TabPane>
      </Tabs>
    </Main>
  )
}
export default AssetExpire
