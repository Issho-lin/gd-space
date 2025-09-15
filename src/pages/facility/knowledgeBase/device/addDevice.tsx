import { SubTitle, Table } from '@/components'
import { useColumn } from '@/hooks'
import { Row } from 'antd'
import SelectDevice from '@/pages/facility/components/DeviceSelect'
import { useMemo, useState } from 'react'
import type { ResDevice } from '@/api/facility/asset/ledger'

interface IP {
  value?: ResDevice[]
  onChange?: (data: ResDevice[]) => void
}

const AddDevice: React.FC<IP> = ({ value = [], onChange }) => {
  const [showDeviceSelect, setShowDeviceSelect] = useState(false)

  //   const [selectedList, setSelectedList] = useState<ResDevice[]>([])

  const [columns] = useColumn({
    _columns: [
      {
        key: 'index',
        title: '序号',
        width: 100,
      },
      {
        key: 'deviceName',
        title: '设备名称',
      },
    ],
    actions: ['delete'],
    fixed: 'right',
    width: 120,
    onClick: (_type: string, record: ResDevice) => {
      onChange?.(value.filter((item) => item.id !== record.id))
    },
  })

  const dataSource = useMemo(() => {
    return value.map((item, index) => ({
      ...item,
      index: index + 1,
    }))
  }, [value])

  return (
    <>
      <Row align="middle" style={{ marginTop: 40, marginBottom: 20 }}>
        <SubTitle style={{ fontSize: 15 }}>关联设备</SubTitle>
        <a style={{ marginLeft: 20 }} onClick={() => setShowDeviceSelect(true)}>
          选择（{value.length}）
        </a>
      </Row>
      <Table rowKey="id" columns={columns} dataSource={dataSource} pagination={false} />
      <SelectDevice
        multiple={true}
        visible={showDeviceSelect}
        onCancel={() => setShowDeviceSelect(false)}
        selectedList={value}
        onSubmit={(data) => {
          onChange?.(data)
          setShowDeviceSelect(false)
        }}
        hasProject={false}
      />
    </>
  )
}

export default AddDevice
