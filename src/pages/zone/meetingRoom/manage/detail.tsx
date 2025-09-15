/*
 * @Author: linqibin
 * @Date: 2024-11-06 09:51:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-14 10:42:38
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import { Descriptions, SubTitle } from '@components'
import { infoColumns, strategyColumns } from './const'
import { useApi, useLocation } from '@hooks'
import { useUserStore } from '@store/user'

const MeetingRoomDetail: React.FC = () => {
  const { query } = useLocation<{ id: string }>()

  const {
    ZoneMeetingRoom: { useMeetingRoomInfo },
  } = useApi('Zone')
  const { info } = useMeetingRoomInfo(+query.id)

  const imagePath = useUserStore((state) => state.imagePath)

  return (
    <Layout title="会议室详情">
      <div style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}>
        <SubTitle style={{ marginBottom: 36, fontSize: 16 }}>基础信息</SubTitle>
        <Descriptions>
          {infoColumns.map((item) => (
            <Descriptions.Item key={item.key} label={item.title} span={12}>
              {info
                ? item.render
                  ? item.render(info?.[item.key], info, imagePath)
                  : info?.[item.key]
                : '--'}
            </Descriptions.Item>
          ))}
        </Descriptions>
        <SubTitle style={{ margin: '36px 0', fontSize: 16 }}>策略配置</SubTitle>
        <Descriptions>
          {strategyColumns.map((item) => (
            <Descriptions.Item key={item.key} label={item.title} span={item.span ?? 12}>
              {info ? (item.render ? item.render(info?.[item.key], info) : info?.[item.key]) : '--'}
            </Descriptions.Item>
          ))}
        </Descriptions>
      </div>
    </Layout>
  )
}
export default MeetingRoomDetail
