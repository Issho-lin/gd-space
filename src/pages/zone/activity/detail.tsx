/*
 * @Author: linqibin
 * @Date: 2024-12-03 14:04:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 18:52:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Drawer, SubTitle } from '@components'
import { activityInfoColumns, enrollSettingCoulmns } from './const'
import type { ResActivityPage } from '@/api/zone/activity'
import { useUserStore } from '@store/user'

interface IProps {
  visible: boolean
  data?: ResActivityPage
  onClose?: () => void
}

const ActivityDetail: React.FC<IProps> = ({ visible, data, onClose }) => {
  const imagePath = useUserStore((state) => state.imagePath)
  return (
    <Drawer
      open={visible}
      title="查看活动"
      onClose={onClose}
      width={880}
      styles={{ body: { paddingBottom: 40 } }}
    >
      <SubTitle style={{ margin: '20px 0' }}>活动信息</SubTitle>
      <Descriptions>
        {activityInfoColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.label} span={24}>
            {data?.[item.key] !== undefined
              ? item.render
                ? item.render(data[item.key] as never, data, imagePath)
                : data[item.key]
              : '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ margin: '20px 0' }}>报名设置</SubTitle>
      <Descriptions>
        {enrollSettingCoulmns.map((item) => (
          <Descriptions.Item key={item.key} label={item.label} span={24}>
            {data?.[item.key] !== undefined
              ? item.render
                ? item.render(data[item.key] as never, data)
                : data[item.key]
              : '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </Drawer>
  )
}
export default ActivityDetail
