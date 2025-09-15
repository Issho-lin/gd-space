/*
 * @Author: linqibin
 * @Date: 2023-06-26 15:51:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 15:23:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetLedger } from '@/api/facility'
import type { ResAssetExtraField } from '@/api/facility/asset/classify'
import { Select, UploadFile } from '@/components'
import { useApi } from '@/hooks'
import { isJSON } from '@/utils/tool'
import { DatePicker, Input, InputNumber, TreeSelect } from 'antd'
import dayjs from 'dayjs'
import { useEffect } from 'react'
import { EventEmitter } from 'events'

const emitter = new EventEmitter()

const $DatePicker: React.FC<{
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
}> = ({ value, onChange, placeholder }) => {
  return (
    <DatePicker
      placeholder={placeholder}
      style={{ width: '100%' }}
      value={value ? dayjs(value) : undefined}
      onChange={(_v, str) => onChange?.(str)}
    />
  )
}

const Department: React.FC<{
  value?: { id: string; label: string }
  onChange?: (value: { id: string; label: string }) => void
  placeholder?: string
}> = (props) => {
  // 机构数据
  const { useFetchOrgTreeApi } = useApi('Common')
  const { orgTree, fetchOrgTree } = useFetchOrgTreeApi()

  useEffect(() => {
    fetchOrgTree({ haveIcon: false })
  }, [fetchOrgTree])

  useEffect(() => {
    setTimeout(() => {
      if (!props.value?.id) return
      emitter.emit('employeeOrg', props.value.id)
    }, 500)
  }, [props.value?.id])

  return (
    <TreeSelect
      treeData={orgTree}
      showSearch={true}
      treeNodeFilterProp="title"
      placeholder={props.placeholder}
      value={props.value?.id}
      onChange={(v: string, labelList) => {
        emitter.emit('changeEmployeeOrg', v)
        props.onChange?.({
          id: v,
          label: labelList[0] as string,
        })
      }}
    />
  )
}

const ContactPerson: React.FC<{
  value?: { id: string; label: string }
  onChange?: (value?: { id: string; label: string }) => void
  placeholder?: string
}> = ({ value, onChange, placeholder }) => {
  //员工数据
  const { useStaffAPi } = useApi('Staff')
  const { fetchStaffList, staffList } = useStaffAPi()

  useEffect(() => {
    emitter.on('employeeOrg', (v) => {
      if (!v) return
      fetchStaffList({ employeeOrg: v, pageSize: 100000 })
    })
    emitter.on('changeEmployeeOrg', () => {
      onChange?.(undefined)
    })
    return () => {
      emitter.removeAllListeners()
    }
  }, [fetchStaffList, onChange])

  return (
    <Select
      showSearch={true}
      optionFilterProp="children"
      placeholder={placeholder}
      value={value?.id}
      onChange={(v, option: any) => {
        console.log(v, option)
        onChange?.({
          id: v,
          label: option?.children,
        })
      }}
    >
      {staffList.map((item) => (
        <Select.Option value={item.employeeId} key={item.employeeId}>
          {item.employeeName}
        </Select.Option>
      ))}
    </Select>
  )
}

const Supplier: React.FC<{
  value?: { id: string; label: string }
  onChange?: (value?: { id: string; label: string }) => void
  placeholder?: string
}> = (props) => {
  const {
    AssetSupplier: { useAssetSupplierList },
  } = useApi('Facility')
  const { getSupplierList, supplierList } = useAssetSupplierList()

  useEffect(() => {
    getSupplierList()
  }, [getSupplierList])

  return (
    <Select
      {...props}
      value={props.value?.id}
      onChange={(v, option: any) => {
        console.log(v, option)
        props.onChange?.({
          id: v,
          label: option?.children,
        })
      }}
    >
      {supplierList.map((item) => (
        <Select.Option key={item.id} value={item.id}>
          {item.supplierName}
        </Select.Option>
      ))}
    </Select>
  )
}

interface IP {
  item: ResAssetExtraField
  value?: any
  onChange?: (value: any) => void
}

const ExtraFields: React.FC<IP> = ({ item, ...rest }) => {
  if (item.type === 1) {
    return (
      <Input
        placeholder={`请输入${item.name}`}
        maxLength={50}
        suffix={item.code === 'expirationDate' ? '天' : undefined}
        {...rest}
      />
    )
  }
  if (item.type === 2 || item.type === 3) {
    if (item.code === 'departmentId') {
      return <Department placeholder={`请选择${item.name}`} {...rest} />
    }
    if (item.code === 'contactPersonId') {
      return <ContactPerson placeholder={`请选择${item.name}`} {...rest} />
    }
    if (item.code === 'manufacturerId') {
      return <Supplier placeholder={`请选择${item.name}`} {...rest} />
    }
    return (
      <Select
        placeholder={`请选择${item.name}`}
        mode={item.type === 3 ? 'multiple' : undefined}
        {...rest}
      >
        {(!!item.options && isJSON(item.options) ? JSON.parse(item.options) : [])?.map(
          (option: string) => (
            <Select.Option value={option} key={option}>
              {option}
            </Select.Option>
          ),
        )}
      </Select>
    )
  }
  if (item.type === 4) {
    return <$DatePicker placeholder={`请选择${item.name}`} {...rest} />
  }
  if (item.type === 5) {
    return <UploadFile maxCount={1} uploadUrl={AssetLedger.AssetLedgerUploadUrl} {...rest} />
  }
  if (item.type === 6) {
    return (
      <InputNumber placeholder={`请选择${item.name}`} max={Number.MAX_SAFE_INTEGER} style={{ width: '100%' }} {...rest} />
    )
  }
  return null
}
export default ExtraFields
