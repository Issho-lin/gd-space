/*
 * @Author: linqibin
 * @Date: 2023-06-28 17:50:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-17 16:10:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResAssetLedgerList } from '@/api/facility/asset/ledger'
import { Tag } from 'antd'
import { useState } from 'react'
import AddDevice from './DeviceSelect'

interface IP {
  value?: ResAssetLedgerList[]
  onChange?: (value: ResAssetLedgerList[]) => void
  projectId?: number
}

const SelectDevice: React.FC<IP> = ({ value, onChange, projectId }) => {
  const [visible, setVisible] = useState(false)

  const onSubmit = (data: ResAssetLedgerList[]) => {
    onChange?.(data)
    setVisible(false)
  }

  return (
    <>
      <div>
        {value?.map((item) => (
          <Tag
            key={item.id}
            style={{ padding: '2px 10px', fontSize: 14, margin: 3 }}
            closable
            color="blue"
            onClose={() => onChange?.(value.filter((v) => v.id !== item.id))}
          >
            {item.deviceName}
          </Tag>
        ))}
        <a onClick={() => setVisible(true)} style={{ marginLeft: 10 }}>
          选择关联设备
        </a>
      </div>
      <AddDevice
        visible={visible}
        onCancel={() => setVisible(false)}
        onSubmit={onSubmit}
        selectedList={value}
        multiple={true}
        projectId={projectId}
      />
    </>
  )
}

export default SelectDevice
