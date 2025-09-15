import { Drawer, Form, Select, Button, Table } from '@components'
import { useApi, useTable } from '@hooks'
import { Input, Row } from 'antd'
import { EnergyGraph } from '@/api/energy'

import { Key, useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import styles from './edit-device.module.less'
interface IP {
  visible: boolean
  onClose: VoidFunction
  onFinish: (list: EnergyGraph.ResEnergyModelDevicePage[]) => void
  disabelIds: string[]
  getContainer?: () => HTMLElement
}
const EditDevices: React.FC<IP> = ({ visible, onClose, onFinish, disabelIds, getContainer }) => {
  const location = useLocation()

  const { useCommonApi } = useApi('EnergyGraph')
  const { deviceTypeList, queryDeviceTypeListApi, total, pageData, queryDevicePageDataApi } =
    useCommonApi()
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onReset = () => {
    filterForm.resetFields()
    onSearch?.()
  }
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  useEffect(() => {
    queryDeviceTypeListApi.run({ subCategoryId: 'metering_system' })
  }, [])

  useEffect(() => {
    onReset()
    setIds([])
  }, [visible])

  useEffect(() => {
    queryDevicePageDataApi.run({
      ...page,
      ...filters,
      projectId: location.state.projectId,
      subCategoryId: 'metering_system',
    })
  }, [page, filters, location])

  const [ids, setIds] = useState<Key[]>([])
  const [items, setItems] = useState<EnergyGraph.ResEnergyModelDevicePage[]>([])

  const columns = [
    {
      key: 'deviceCode',
      title: '设备编码',
      ellipsis: true,
    },
    {
      key: 'deviceName',
      title: '设备名称',
      ellipsis: true,
    },
    {
      key: 'productName',
      title: '所属产品',
      ellipsis: true,
    },
    {
      key: 'subCategoryName',
      title: '所属系统',
      ellipsis: true,
    },
  ]

  const onSubmit = useCallback(() => {
    onFinish(items)
    onClose()
  }, [items])

  return (
    <Drawer
      title="关联计量表"
      open={visible}
      onClose={onClose}
      width={800}
      className={styles.edit}
      getContainer={getContainer}
    >
      <Row justify="end" style={{ marginBottom: 20 }}>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="searchKey">
            <Input placeholder="输入设备编码/设备名称" style={{ width: 220 }} autoComplete="off" />
          </Form.Item>
          <Form.Item name="typeCode">
            <Select
              options={deviceTypeList}
              fieldNames={{ label: 'typeName', value: 'typeCode' }}
              placeholder="选择产品分类"
              style={{ width: 180 }}
            />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onSearch}>
            查询
          </Button>
          <Button onClick={onReset}>重置</Button>
        </Form>
      </Row>
      <Table
        rowKey="id"
        order
        dataSource={pageData}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        columns={columns}
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys: ids,
          onChange: (k, v) => {
            setItems(v)
            setIds(k)
          },
          getCheckboxProps: (record: EnergyGraph.ResEnergyModelDevicePage) => ({
            disabled: disabelIds.includes(record.deviceId),
          }),
        }}
      />
      <div className={styles.footer}>
        <Row justify="end" align="middle">
          <div className={styles.count}>已选择 {ids.length} 个设备</div>
          <Button onClick={onClose}>取消</Button>
          <Button type="primary" onClick={onSubmit}>
            确认
          </Button>
        </Row>
      </div>
    </Drawer>
  )
}
export default EditDevices
