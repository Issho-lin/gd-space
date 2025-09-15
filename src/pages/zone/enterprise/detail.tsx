/*
 * @Author: linqibin
 * @Date: 2024-09-29 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-10 15:31:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Drawer, Empty, SubTitle } from '@components'
import { detailFormData } from './const'

interface IProps {
  visible: boolean
  onClose?: VoidFunction
  data?: any
}

const DetailModal: React.FC<IProps> = ({ visible, onClose, data }) => {
  return (
    <Drawer open={visible} onClose={onClose} width={800} title="企业详情">
      <SubTitle style={{ marginTop: 20, marginBottom: 20 }}>企业信息</SubTitle>
      <Descriptions>
        {detailFormData.map((item) => (
          <Descriptions.Item key={item.key} label={item.label}>
            {data ? (item.render ? item.render(data[item.key]) : data[item.key]) ?? '--' : '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ marginTop: 40, marginBottom: 20 }}>企业介绍</SubTitle>
      {!data?.remark ? <Empty /> : <div dangerouslySetInnerHTML={{ __html: data.remark }} />}
    </Drawer>
  )
}
export default DetailModal
