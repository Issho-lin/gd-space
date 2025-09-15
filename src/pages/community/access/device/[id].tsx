/*
 * @Author: linqibin
 * @Date: 2022-01-17 11:17:37
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 11:03:36
 * @Description: 门禁设备-详情（废弃）
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Main from '@/layouts/withCard'
import { Tabs } from 'antd'
import { GrantedClient, GrantedStaff, GrantedTemporary } from './granted'
// import type { ListType } from '@/api/community/access/device'

const DeviceDetail: React.FC = (props) => {
  console.log(props)

  return (
    <Main card={<div />}>
      <Tabs className="custom-tabs">
        <Tabs.TabPane tab="住户授权" key={1}>
          <GrantedClient visible/>
        </Tabs.TabPane>
        <Tabs.TabPane tab="员工授权" key={2}>
          <GrantedStaff visible/>
        </Tabs.TabPane>
        <Tabs.TabPane tab="临时人员授权" key={3}>
          <GrantedTemporary visible/>
        </Tabs.TabPane>
      </Tabs>
    </Main>
  )
}
export default DeviceDetail
