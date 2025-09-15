/*
 * @Author: linqibin
 * @Date: 2024-09-29 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-10 14:36:16
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions, Drawer, SubTitle, Table } from '@components'
import { detailFormData, openRecordColumns } from './const'

interface IProps {
  visible: boolean
  onClose?: VoidFunction
  data?: any
}

const DetailModal: React.FC<IProps> = ({ visible, onClose, data }) => {
  return (
    <Drawer open={visible} onClose={onClose} width={800} title="访客预约详情">
      <SubTitle style={{ marginTop: 20, marginBottom: 20 }}>访客信息</SubTitle>
      <Descriptions>
        {detailFormData.map((item) => (
          <Descriptions.Item key={item.key} label={item.label}>
            {data
              ? (item.render ? item.render(data[item.key], data) : data[item.key]) ?? '--'
              : '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ marginTop: 40, marginBottom: 20 }}>开门记录</SubTitle>
      <Table
        rowKey="logId"
        columns={openRecordColumns}
        dataSource={data?.visitorDoorOpenLogsVOList ?? []}
        pagination={false}
      />
    </Drawer>
  )
}
export default DetailModal
