/*
 * @Author: linqibin
 * @Date: 2022-03-09 11:14:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 10:01:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import Title from '../title'
import { Table, Button, Modal, Form, Icon } from '@/components'
import { message } from 'antd'
import { useColumn, useApi } from '@/hooks'
import { _carColumns } from '../const'
import CarForm from '../car'
import styles from './car.module.less'
import type { CarListType } from '@/api/community/park/car'
import type { MiddleUserType } from '@/api/community/park/card'
import type { CarPicType } from '../car'

type PropsType = {
  userInfo?: MiddleUserType
  projectId?: number
}

export type CarRefType = {
  selectedCar: CarListType[]
  reset: () => void
}

const CarInfo: React.ForwardRefRenderFunction<any, PropsType> = ({ userInfo, projectId }, ref) => {
  const { useParkCarApi } = useApi('ParkCar')
  const { dispatchDeleteCar, fetchCarList, carList, dispatchAddOrEditCar, loading, confirmLoading } = useParkCarApi()

  const [selectedCar, setSelectedCar] = useState<CarListType[]>([])
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [showAddCar, setShowAddCar] = useState(false)
  const [showSelectCar, setShowSelectCar] = useState(false)
  const [id, setId] = useState<number>()
  const [carPics, setCarPics] = useState<CarPicType>()

  const [form] = Form.useForm()
  // 新增
  const handleAddCar = useCallback(async () => {
    if (!userInfo?.userId) {
      message.info('请先选择用户姓名')
      return
    }
    if (!projectId) {
      message.info('请先选择所属项目')
      return
    }
    const cars = await fetchCarList({
      middleUserId: userInfo.userId,
      projectId,
    })
    if (cars?.length) {
      setShowSelectCar(true)
    } else {
      setShowAddCar(true)
    }
  }, [fetchCarList, projectId, userInfo?.userId])
  // 新增数据提交
  const handleAddCardFinish = useCallback(
    (values) => {
      if (!userInfo || !projectId) {
        return
      }
      const carId = id
      dispatchAddOrEditCar(
        {
          ...values,
          middleUserId: userInfo.userId,
          id,
        },
        async () => {
          setShowAddCar(false)
          const cars = await fetchCarList({
            middleUserId: userInfo.userId,
            projectId,
            searchKey: values.plate,
          })
          if (!cars?.length) {
            return
          }
          if (carId) {
            //   编辑
            setSelectedCar((c) => {
              if (c.find((o) => o.id === carId)) {
                return cars.filter((item) => item.id === carId)
              }
              return c
            })
          } else {
            //   新增
            setSelectedCar(cars.filter((item) => item.plate === values.plate))
          }
        },
      )
    },
    [dispatchAddOrEditCar, fetchCarList, projectId, userInfo, id],
  )
  // 删除
  const handleDelete = useCallback(
    (record: CarListType) => {
      dispatchDeleteCar(
        {
          id: record.id,
        },
        () => {
          if (record.id === selectedCar[0]?.id) {
            setSelectedCar([])
            setSelectedKeys([])
          }
          if (!userInfo || !projectId) {
            return
          }
          fetchCarList({
            middleUserId: userInfo.userId,
            projectId,
          })
        },
      )
    },
    [dispatchDeleteCar, fetchCarList, projectId, selectedCar, userInfo],
  )
  // 编辑
  const handleEdit = useCallback(
    (record: CarListType) => {
      setId(record.id)
      setShowAddCar(true)
      form.setFieldsValue({
        ...record,
        plateProvince: record.plate?.[0],
        plateNo: record.plate?.substring(1),
      })
      Object.keys(record)
        ?.filter((k) => k.includes('Picture'))
        ?.forEach((k) => {
          setCarPics((p) => ({
            ...p,
            [k]: record[k],
          }))
        })
    },
    [form],
  )
  // 表格操作
  const handleCarActions = useCallback(
    (type: string, record: CarListType) => {
      switch (type) {
        case 'delete':
          if (!showSelectCar) {
            setSelectedCar([])
            setSelectedKeys([])
            return
          }
          handleDelete(record)
          break
        case 'edit':
          handleEdit(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit, showSelectCar],
  )
  // 添加其他车辆
  const onAdd = useCallback(() => {
    setShowSelectCar(false)
    setShowAddCar(true)
    setCarPics({
      showCarInsurancePicture: '',
      showCarPicture: '',
      showDrivingLicenseBackPicture: '',
      showDrivingLicensePicture: '',
      showPassLicenseBackPicture: '',
      showPassLicensePicture: '',
    })
  }, [])
  // 配置表格操作栏
  const [columns] = useColumn({
    _columns: _carColumns,
    width: 130,
    actions: ['edit', 'delete'],
    admin: true,
    onClick: handleCarActions,
  })

  useEffect(() => {
    if (!showAddCar) {
      console.log('----')
      setId(undefined)
      setCarPics(undefined)
      form.resetFields()
    }
  }, [form, showAddCar])

  useImperativeHandle(
    ref,
    () => ({
      selectedCar,
      reset: () => {
        setSelectedCar([])
        setSelectedKeys([])
      },
    }),
    [selectedCar],
  )
  return (
    <>
      <Title>车辆信息</Title>
      {selectedCar.length > 0 ? (
        <Table rowKey="id" columns={columns} dataSource={selectedCar} pagination={false} />
      ) : (
        <Button className={styles.add} icon="add" onClick={handleAddCar}>
          新增车辆
        </Button>
      )}
      <Modal
        open={showSelectCar}
        title="选择车辆"
        width={1000}
        onCancel={() => {
          setShowSelectCar(false)
          setSelectedKeys([])
          setSelectedCar([])
        }}
        onOk={() => {
          setShowSelectCar(false)
        }}
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={carList}
          pagination={false}
          loading={loading}
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: (keys, rows) => {
              const length = keys.length - 1
              setSelectedKeys(length === -1 ? [] : [keys[length]])
              setSelectedCar(length === -1 ? [] : [rows[length]])
            },
            // type: 'radio',
            hideSelectAll: true,
            getCheckboxProps: (record: CarListType) => ({
              disabled: !record.status,
            }),
          }}
        />
        <div className={styles.tool}>
          <a onClick={onAdd} className={styles['add-more']}>
            <Icon name="add" />
            添加其它
          </a>
        </div>
      </Modal>
      <Modal
        open={showAddCar}
        width={760}
        title={id ? '编辑车辆' : '新增车辆'}
        onCancel={() => {
          setShowAddCar(false)
        }}
        onOk={() => {
          form.submit()
        }}
        confirmLoading={confirmLoading}
      >
        <CarForm form={form} onFinish={handleAddCardFinish} carPics={carPics} />
      </Modal>
    </>
  )
}

export default forwardRef(CarInfo)
