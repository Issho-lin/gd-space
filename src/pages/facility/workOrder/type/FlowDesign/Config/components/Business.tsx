/*
 * @Author: linqibin
 * @Date: 2023-07-12 16:35:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-08 17:08:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@/components'
import { useApi } from '@/hooks'
import { BUSINESS_CODE_ENUM } from '@/pages/facility/workOrder/common/const'
import { Space } from 'antd'
import { useEffect, useMemo } from 'react'

export interface IBusiness {
  orderType?: string
  businessCode?: string
  businessName?: string
}

interface IP {
  value: IBusiness
  onChange: (value: IBusiness) => void
  isCreate?: boolean
}

const Business: React.FC<IP> = ({ value, onChange, isCreate }) => {
  const {
    WorkOrderType: { useWorkOrderTypeList },
    WorkOrderPool: { useWorkOrderStatusList },
  } = useApi('Facility')

  const { workOrderTypeList } = useWorkOrderTypeList()
  const { workOrderStatusList, getWorkOrderStatusList } = useWorkOrderStatusList({
    immediately: false,
  })

  const onChangeType = (v: string) => {
    onChange({
      orderType: v,
      businessCode: undefined,
      businessName: undefined,
    })
  }

  useEffect(() => {
    if (value.orderType) {
      getWorkOrderStatusList({
        typeCode: value.orderType,
        workflowShow: 1,
      })
    }
  }, [getWorkOrderStatusList, value.orderType])

  const onChangeBussiness = (v: string, opt: any) => {
    console.log(opt)

    onChange({
      ...value,
      businessName: opt?.children,
      businessCode: v,
    })
  }

  const optitons = useMemo(() => {
    if (isCreate) {
      return [
        {
          value: BUSINESS_CODE_ENUM.GD_CJGD,
          label: '创建工单',
        },
      ]
    }
    return workOrderStatusList
  }, [isCreate, workOrderStatusList])

  return (
    <Space>
      <Select style={{ width: 180 }} onChange={onChangeType} value={value.orderType} disabled>
        {workOrderTypeList.map((item) => (
          <Select.Option key={item.typeCode} value={item.typeCode}>
            {item.typeName}
          </Select.Option>
        ))}
      </Select>
      <Select
        style={{ width: 180 }}
        onChange={onChangeBussiness}
        value={value.businessCode}
        disabled
      >
        {optitons.map((item) => (
          <Select.Option key={item.value} value={item.value}>
            {item.label}
          </Select.Option>
        ))}
      </Select>
    </Space>
  )
}
export default Business
