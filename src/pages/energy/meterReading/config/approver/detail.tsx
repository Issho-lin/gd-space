/*
 * @Author: linqibin
 * @Date: 2024-08-14 16:39:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-23 17:47:10
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Drawer } from '@components'
import { detailColumns } from './const'
import type { IDetail } from '@/hooks/useApi/energy/meterReading/approver'

interface IProps {
  visible: boolean
  onClose: () => void
  data?: IDetail
}
const DetailModal: React.FC<IProps> = ({ visible, onClose, data }) => {
  return (
    <Drawer title="详情" open={visible} onClose={onClose} width={800}>
      <Descriptions style={{ marginTop: 40 }}>
        {detailColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.title} span={24}>
            {item.render ? item.render(data?.[item.key]) : data?.[item.key] ?? '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </Drawer>
  )
}
export default DetailModal
