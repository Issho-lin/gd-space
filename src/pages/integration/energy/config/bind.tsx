/*
 * @Author: linqibin
 * @Date: 2023-02-17 15:55:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:39:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Select, Table } from '@/components'
import { devColumns } from './const'
import { useApi } from '@/hooks'
import styles from './bind.module.less'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Input, message } from 'antd'
import cx from 'classnames'
import type { MeterConfigListType } from '@/api/integration/energy'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: () => void
  devTypeOpt: OptionsType[]
  projectOpt: OptionsType[]
  operateType: string
  data?: MeterConfigListType
}

const BindModal: React.FC<IP> = ({
  visible,
  onCancel,
  onOk,
  devTypeOpt,
  operateType,
  data,
  projectOpt,
}) => {
  const {
    Energy: { useMeterConfigApi, useMeterConfigDevApi },
  } = useApi('Integration')
  const { dispatchAddMeterConfig, dispatchUpdateMeterConfig } = useMeterConfigApi()

  const {
    devTotal,
    deviceList,
    loading,
    editLoading,
    fetchMeterConfigDevice,
    fetchMeterConfigEditDevice,
    clientOpt,
    fetchMeterConfigClient,
    fetchMeterConfigBindedDevice,
    bindedDevIds,
  } = useMeterConfigDevApi()

  const [pageNum, setPageNum] = useState(1)
  const [searchKey, setSearchKey] = useState<string>()
  const [inputVal, setInputVal] = useState<string>()
  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  const [clientId, setClientId] = useState<number>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [subCategoryId, setSubCategoryId] = useState<string>('-1')

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchMeterConfigClient({ projectId })
  }, [fetchMeterConfigClient, projectId])

  const fetchList = useCallback(() => {
    if (!subCategoryId || !projectId) {
      return
    }
    let subCategoryIds = subCategoryId
    if (subCategoryId === '-1') {
      subCategoryIds = devTypeOpt.map((item) => item.value).join(',')
    }
    const params = {
      pageNum,
      pageSize: 10,
      searchKey,
      subCategoryIds,
      projectId,
    }
    if (operateType === 'add') {
      fetchMeterConfigDevice(params)
    } else if (bindedDevIds.length > 0) {
      fetchMeterConfigEditDevice({
        ...params,
        deviceIds: bindedDevIds.join(','),
      })
    }
  }, [
    bindedDevIds,
    devTypeOpt,
    fetchMeterConfigDevice,
    fetchMeterConfigEditDevice,
    operateType,
    pageNum,
    projectId,
    searchKey,
    subCategoryId,
  ])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    if (operateType === 'add' || !data || !visible) {
      return
    }
    setClientId(data.clientId)
    setProjectId(data.projectId)
    setProjectName(data.projectName)
    fetchMeterConfigBindedDevice({
      clientId: data.clientId,
    })
  }, [data, fetchMeterConfigBindedDevice, operateType, visible])

  useEffect(() => {
    setSelectedRowKeys(bindedDevIds)
  }, [bindedDevIds])

  const handleOk = useCallback(() => {
    if (!selectedRowKeys.length) {
      message.info('请选择要关联的设备')
      return
    }
    if (!projectId || !projectName || !clientId) {
      message.info('请选择住户')
      return
    }
    const params = selectedRowKeys.map((key) => ({
      projectId,
      projectName,
      clientId,
      deviceId: key,
    }))
    if (operateType === 'add') {
      dispatchAddMeterConfig.run(params, onOk)
    } else {
      dispatchUpdateMeterConfig.run(params, onOk)
    }
  }, [
    clientId,
    dispatchAddMeterConfig,
    dispatchUpdateMeterConfig,
    onOk,
    operateType,
    projectId,
    projectName,
    selectedRowKeys,
  ])

  const onRowSelect = useCallback((row, selected) => {
    if (selected) {
      setSelectedRowKeys((keys) => [...keys, row.deviceId])
    } else {
      setSelectedRowKeys((keys) => {
        return keys.filter((k) => k !== row.deviceId)
      })
    }
  }, [])

  const onProjectChange = useCallback((v, option) => {
    setProjectId(v)
    setProjectName(option.label)
    setClientId(undefined)
    setSubCategoryId('-1')
    setPageNum(1)
  }, [])

  const onCategoryChange = useCallback((v) => {
    setSubCategoryId(v)
    setPageNum(1)
  }, [])

  useEffect(() => {
    if (!visible) {
      scrollRef.current?.scrollTo({ top: 0 })
      setClientId(undefined)
      setSearchKey(undefined)
      setInputVal(undefined)
      setSelectedRowKeys([])
      setPageNum(1)
      setSubCategoryId('-1')
    }
  }, [visible])

  return (
    <Modal
      width={760}
      title={operateType === 'add' ? '关联设备' : '编辑'}
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
      centered
      confirmLoading={dispatchAddMeterConfig.loading || dispatchUpdateMeterConfig.loading}
    >
      {operateType === 'add' && (
        <>
          <div className={styles.top}>
            <Select
              options={projectOpt}
              placeholder="输入搜索项目"
              style={{ width: 180, marginRight: 10 }}
              showSearch
              optionFilterProp="label"
              value={projectId}
              onChange={onProjectChange}
            />
            <Select
              options={clientOpt}
              style={{ width: 180 }}
              showSearch
              optionFilterProp="label"
              placeholder="输入搜索住户"
              onChange={setClientId}
              value={clientId}
            />
          </div>
          <div className={styles.hr} />
        </>
      )}
      <div className={styles.content}>
        <div ref={scrollRef} className={styles.left}>
          {/* <DeviceList data={devTypeOpt} onChange={onTypeChange} visible={visible} /> */}
          <div className={styles.sub}>
            <h2
              className={cx(styles.title, { [styles.active]: subCategoryId === '-1' })}
              onClick={() => onCategoryChange('-1')}
            >
              能耗设备
            </h2>
            <ul className={styles.list}>
              {devTypeOpt.map((item) => (
                <li
                  key={item.value}
                  className={cx(styles.item, { [styles.active]: subCategoryId === item.value })}
                  onClick={() => onCategoryChange(item.value)}
                >
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <h3 className={styles.title}>选择要关联的设备</h3>
            <div className={styles['input-group']}>
              <Input
                style={{ width: 180 }}
                placeholder="请输入设备名称"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
              />
              <Button type="primary" icon="search" onClick={() => setSearchKey(inputVal)}>
                搜索
              </Button>
            </div>
          </div>
          <Table
            rowKey="deviceId"
            columns={devColumns}
            dataSource={deviceList}
            total={devTotal}
            current={pageNum}
            onChange={setPageNum as any}
            rowSelection={{
              type: 'checkbox',
              onSelect: onRowSelect,
              selectedRowKeys,
              hideSelectAll: true,
            }}
            scrollY={220}
            pageSize={10}
            loading={loading || editLoading}
          />
          {deviceList.length > 0 && (
            <div className={styles.tip}>
              已选择 <span className={styles.num}>{selectedRowKeys.length}</span> 个设备
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
export default BindModal
