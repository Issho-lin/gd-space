/*
 * @Author: linqibin
 * @Date: 2023-08-01 17:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-11 18:19:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, SubTitle, Descriptions, Table, Loading } from '@/components'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import { borrowColumns, receiveColumns } from './const'

interface IProps {
  visible: boolean
  onClose?: () => void
  userId?: number
}

const Detail: React.FC<IProps> = ({ visible, onClose, userId }) => {
  const {
    StashConsuming: { useStashConsumingApi },
  } = useApi('Facility')
  const { getEmpReqDetail, empReqDetail, detLoading } = useStashConsumingApi()

  useEffect(() => {
    if (visible && userId) {
      getEmpReqDetail({ userId })
    }
  }, [getEmpReqDetail, userId, visible])
  return (
    <Drawer title="员工领用详情" open={visible} onClose={onClose} width={900}>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>基础信息</SubTitle>
      <Descriptions>
        <Descriptions.Item label="姓名（工号）" span={12}>
          {empReqDetail?.employeeName}（{empReqDetail?.employeeNo}）
        </Descriptions.Item>
        <Descriptions.Item label="联系方式" span={12}>
          {empReqDetail?.employeePhone}
        </Descriptions.Item>
        <Descriptions.Item label="所属部门" span={24}>
          {empReqDetail?.employeeDepartment}
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>借用物品</SubTitle>
      <Table
        rowKey="index"
        columns={borrowColumns}
        dataSource={empReqDetail?.borrowList ?? []}
        pagination={false}
      />
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>领用物品</SubTitle>
      <Table
        rowKey="index"
        columns={receiveColumns}
        dataSource={empReqDetail?.requisitionList ?? []}
        pagination={false}
      />
      <Loading show={detLoading}/>
    </Drawer>
  )
}
export default Detail
