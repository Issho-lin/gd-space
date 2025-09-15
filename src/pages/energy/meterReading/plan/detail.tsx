/*
 * @Author: linqibin
 * @Date: 2024-08-13 15:50:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-13 15:55:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Drawer } from '@components'
import { detailColumns } from './const'
import type { ResMeterReadingPlanDetail } from '@/api/energy/meterReading/plan'

interface IProps {
  visible: boolean
  onClose: () => void
  data?: ResMeterReadingPlanDetail
}

const DetailModal: React.FC<IProps> = ({ visible, onClose, data }) => {
  return (
    <Drawer open={visible} onClose={onClose} title="计划详情" width={800}>
      <Descriptions style={{ marginTop: 40 }}>
        {detailColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.title} span={24}>
            {item.render ? item.render(data?.[item.key], data) : data?.[item.key] ?? '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </Drawer>
  )
}
export default DetailModal
