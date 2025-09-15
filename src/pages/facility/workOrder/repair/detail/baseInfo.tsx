/*
 * @Author: linqibin
 * @Date: 2023-06-29 10:09:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 14:27:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResRepairOrderDetail } from '@/api/facility/workOrder/repair'
import { Descriptions, SubTitle, Table } from '@/components'
import { Space } from 'antd'
import { BUSINESS_CODE_ENUM, WORK_ORDER_ORDERSOURCE_MAP } from '../../common/const'
import { relatedDeviceColumns, repairContentColumns, repairPersonColumns } from './const'
import { useMemo } from 'react'
interface IP {
  data?: ResRepairOrderDetail
}

const BaseInfo: React.FC<IP> = ({
  data: {
    repairDetailsInfoVO,
    repairContentVO,
    // repairTypeList,
    // repairPersonList,
    // repairDesInfoVO,
    deviceInfoList,
    repairRecordList,
  } = {},
}) => {
  const repairTypeList = useMemo(() => {
    if (!repairRecordList?.length) {
      return []
    }
    return repairRecordList[repairRecordList.length - 1].repairTypeList ?? []
  }, [repairRecordList])

  const repairPersonList = useMemo(() => {
    if (!repairRecordList?.length) {
      return []
    }
    return repairRecordList[repairRecordList.length - 1].repairPersonList ?? []
  }, [repairRecordList])

  const repairDesInfoVO = useMemo(() => {
    if (!repairRecordList?.length) {
      return { handleDesc: '', workOrderFileList: [] }
    }
    const cur = repairRecordList[repairRecordList.length - 1]
    return {
      handleDesc: cur.handleDesc,
      workOrderFileList: cur.workOrderFileList ?? [],
    }
  }, [repairRecordList])

  return (
    <>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>工单详情</SubTitle>
      <Descriptions style={{ marginBottom: 40 }}>
        <Descriptions.Item label="工单号" span={12}>
          {repairDetailsInfoVO?.workCode}
        </Descriptions.Item>
        <Descriptions.Item label="状态" span={12}>
          <span
            style={{
              fontWeight: 550,
              color:
                repairDetailsInfoVO?.businessCode === BUSINESS_CODE_ENUM.GD_END
                  ? '#52c41a'
                  : '#ffa500',
            }}
          >
            {repairDetailsInfoVO?.businessName}
          </span>
        </Descriptions.Item>
        <Descriptions.Item label="提单人" span={12}>
          {repairDetailsInfoVO?.initiatorName}
        </Descriptions.Item>
        <Descriptions.Item label="提单人联系电话" span={12}>
          {repairDetailsInfoVO?.initiatorMobile}
        </Descriptions.Item>
        <Descriptions.Item label="创建时间" span={12}>
          {repairDetailsInfoVO?.createTime}
        </Descriptions.Item>
        <Descriptions.Item label="所属项目" span={12}>
          {repairDetailsInfoVO?.projectName}
        </Descriptions.Item>
        <Descriptions.Item label="起单来源" span={12}>
          {repairDetailsInfoVO?.orderSource
            ? WORK_ORDER_ORDERSOURCE_MAP.get(repairDetailsInfoVO.orderSource)
            : ''}
        </Descriptions.Item>
        <Descriptions.Item label="当前处理人" span={12}>
          {repairDetailsInfoVO?.currentHandler}
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>具体内容</SubTitle>
      <Descriptions style={{ marginBottom: 40 }}>
        <Descriptions.Item label="维修种类" span={12}>
          {repairContentVO?.repairTypeName}
        </Descriptions.Item>
        <Descriptions.Item label="维修地点" span={12}>
          {repairContentVO?.repairAddress}
        </Descriptions.Item>
        <Descriptions.Item label="维修说明" span={24}>
          {repairContentVO?.repairDes}
        </Descriptions.Item>
        <Descriptions.Item label="提单附件" span={24}>
          {repairContentVO?.repairFile?.map((item) => (
            <Space key={item.id}>
              <a href={item.filePath} target="_blank" download rel="noreferrer">
                {item.fileName}
              </a>
            </Space>
          ))}
        </Descriptions.Item>
      </Descriptions>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>关联设备</SubTitle>
      <div style={{ marginBottom: 40 }}>
        <Table
          rowKey="id"
          columns={relatedDeviceColumns}
          dataSource={deviceInfoList ?? []}
          pagination={false}
        />
      </div>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>维修内容</SubTitle>
      <div style={{ marginBottom: 40 }}>
        <Table
          rowKey="id"
          columns={repairContentColumns}
          dataSource={repairTypeList ?? []}
          pagination={false}
        />
      </div>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>维修人员</SubTitle>
      <div style={{ marginBottom: 40 }}>
        <Table
          rowKey="id"
          columns={repairPersonColumns}
          dataSource={repairPersonList ?? []}
          pagination={false}
        />
      </div>
      <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>维修信息</SubTitle>
      <Descriptions>
        <Descriptions.Item label="补充说明" span={24}>
          {repairDesInfoVO?.handleDesc}
        </Descriptions.Item>
        <Descriptions.Item label="维修附件" span={24}>
          {repairDesInfoVO?.workOrderFileList?.map((item) => (
            <Space key={item.id}>
              <a href={item.filePath} download>
                {item.fileName}
              </a>
            </Space>
          ))}
        </Descriptions.Item>
      </Descriptions>
    </>
  )
}
export default BaseInfo
