/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 11:18:31
 * @Description: 短信模板
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Tabs } from 'antd'
import OperatorConfig from './config'
import SmsTemplate from './template'
import Main from '@/layouts/main'

const Sms: React.FC = () => {
  return (
    <Main>
      <Tabs>
        <Tabs.TabPane tab="运营商配置" key="1">
          <OperatorConfig />
        </Tabs.TabPane>
        <Tabs.TabPane tab="短信模板" key="2">
          <SmsTemplate />
        </Tabs.TabPane>
      </Tabs>
    </Main>
  )
}
export default Sms
