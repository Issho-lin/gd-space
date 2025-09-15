/*
 * @Author: linqibin
 * @Date: 2022-01-05 14:19:15
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-27 16:09:44
 * @Description: 开放平台-产品管理-注册设备
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { Button, Table, Modal, Form } from '@/components'
import { registerColumns } from './const'
import { useApi, useColumn } from '@/hooks'
import Context from './context'
import { registerFormData } from './const'
import styles from './register.module.less'

const DeviceRegister: React.FC = () => {
  const { useRegisterDeviceApi } = useApi('ProductManage')
  const { useDeviceManageApi } = useApi('DeviceManage')
  // const { fetchDeviceByProductId, deviceList } = useFetchDeviceByProductApi()
  const { fetchRegisterDeviceList, deviceList, total } = useRegisterDeviceApi()
  const { dispatchDeleteDevice } = useDeviceManageApi()

  const { productId } = useContext(Context)

  const [showModal, setShowModal] = useState(false)
  const [pageIdx, setPageIdx] = useState(1)

  const fetchList = useCallback(() => {
    if (!productId) {
      return
    }
    fetchRegisterDeviceList({
      pageSize: 10,
      pageNum: pageIdx,
      productId,
    })
  }, [fetchRegisterDeviceList, pageIdx, productId])

  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteDevice(
        {
          id: record.id,
        },
        () => {
          if (deviceList.length === 1 && pageIdx > 1) {
            setPageIdx((idx) => idx - 1)
          } else {
            fetchList()
          }
        },
      )
    },
    [deviceList.length, dispatchDeleteDevice, fetchList, pageIdx],
  )

  const handleTableActions = useCallback(
    (type: string, record) => {
      switch (type) {
        case 'delete':
          handleDelete(record)
          break

        default:
          break
      }
    },
    [handleDelete],
  )

  const [columns] = useColumn({
    _columns: registerColumns,
    actions: ['delete'],
    onClick: handleTableActions,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <div className={styles['device-register']}>
      <p className={styles.desc}>在进行设备开发前，需要为设备进行注册</p>
      <p className={styles.interpret}>
        设备是归属产品下的具体设备，物联网平台需要为每个设备颁发唯一的设备id凭证。
      </p>
      <Button
        className={styles.button}
        onClick={() => {
          setShowModal(true)
        }}
      >
        注册设备
      </Button>
      <Table
        columns={columns}
        dataSource={deviceList}
        current={pageIdx}
        onChange={setPageIdx}
        total={total}
      />
      <Modal
        title="注册设备"
        visible={showModal}
        width={530}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          setShowModal(false)
        }}
      >
        <Form
          data={registerFormData}
          width="100%"
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        />
      </Modal>
    </div>
  )
}
export default DeviceRegister
