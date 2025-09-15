/*
 * @Author: linqibin
 * @Date: 2022-01-05 16:24:39
 * @LastEditors: liuyue
 * @LastEditTime: 2023-02-15 15:09:36
 * @Description: 开放平台-设备管理-表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form, Icon, Drawer, Back } from '@/components'
import { deviceInfoFormData } from './const'
import { useApi } from '@/hooks'
import { DeviceStatus } from '@/assets/define/const'
import cx from 'classnames'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { DeviceInfoType } from '@/api/open/deviceManage'

export const DetailForm: React.FC<{
  visible: boolean
  onClose?: () => void
  form: FormInstanceType
  onFinish: (values: any) => void
  isEdit: boolean
  setIsEdit: React.Dispatch<React.SetStateAction<boolean>>
  id?: number
  deviceName?: string
  status?: number
  deviceInfo?: DeviceInfoType[]
}> = ({ visible, onClose, form, onFinish, isEdit, setIsEdit, deviceInfo, deviceName, status }) => {
  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingTree, buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()

  const [selProject, setSelProject] = useState()
  const [selBuild, setSelBuild] = useState()

  const floorOptions = useMemo(() => {
    const ary: any = []
    const buildValue: any = buildingTree.filter((item: any) => item?.buildingId === selBuild)[0]
    console.log(buildValue)
    if (buildValue?.children) {
      buildValue?.children?.map((item: { floorName: any; floorId: any }) => {
        ary.push({
          label: item.floorName,
          value: item.floorId,
        })
      })
    }
    return ary
  }, [buildingTree, selBuild])

  const formData = useMemo(() => {
    if (isEdit) {
      const cannotEdit = ['projectName', 'productName', 'deviceId']
      const selectType = ['buildingId', 'floorId']
      return deviceInfoFormData.map((item) => ({
        ...item,
        field: selectType.includes(item.name)
          ? 'SELECT'
          : cannotEdit.includes(item.name)
          ? 'TEXT'
          : 'INPUT',
        rules: [{ required: item.name === 'deviceName' || item.name === 'position' }],
        options:
          item.name === 'buildingId'
            ? buildingOptions
            : item.name === 'floorId'
            ? floorOptions
            : null,
        itemStyle: {
          display: isEdit && !['buildingName', 'floorName'].includes(item.name) ? 'flex' : 'none',
        },
      }))
    } else {
      return deviceInfoFormData.map((item) => ({
        ...item,
        itemStyle: {
          display: !isEdit && !['buildingId', 'floorId'].includes(item.name) ? 'flex' : 'none',
        },
      }))
    }
    return deviceInfoFormData
  }, [buildingOptions, floorOptions, isEdit])

  const onValuesChange = useCallback(
    (name, value) => {
      if (name === 'buildingId') {
        form.setFieldsValue({ floorId: undefined })
        setSelBuild(value)
      }
    },
    [form],
  )

  useEffect(() => {
    if (visible) {
      setSelProject(form.getFieldValue('projectId'))
      setSelBuild(form.getFieldValue('buildingId'))
    }
  }, [form, visible])

  useEffect(() => {
    if (selProject) {
      fetchFloorTreeOptions({ projectId: selProject })
    }
  }, [fetchFloorTreeOptions, selProject])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setIsEdit(false)
    }
  }, [visible, form, setIsEdit])

  const handleFinish = useCallback(
    (values) => {
      const floorName = floorOptions.filter((item: any) => item.value === values?.floorId)?.[0]
        ?.label
      const buildingName: any = buildingOptions.filter(
        (item: any) => item.value === values?.buildingId,
      )?.[0]?.label
      onFinish?.({
        ...values,
        floorName,
        buildingName,
      })

      form.setFieldsValue({
        floorName: floorName,
        buildingName: buildingName,
      })
    },
    [buildingOptions, floorOptions, form, onFinish],
  )

  return (
    <Drawer
      width={740}
      visible={visible}
      onClose={onClose}
      forceRender
      title={
        <div className={styles['drawer-title']}>
          <div className={styles.info}>
            {/* <span className={styles['device-name']}>{deviceName}</span> */}
            <Back text={deviceName} dir="ltr" onBack={onClose} />
            {
              <span className={cx(styles['device-status'], styles[`status_${status}`])}>
                {DeviceStatus.find((item) => item.value === status)?.label}
              </span>
            }
          </div>
          <div className={styles.tool}>
            {!isEdit ? (
              <Icon name="edit" className={styles['editor-icon']} onClick={() => setIsEdit(true)} />
            ) : (
              <Icon
                name="confirm"
                className={styles['confirm-icon']}
                onClick={() => {
                  form.submit()
                }}
              />
            )}
          </div>
        </div>
      }
    >
      <div className={styles.drawer}>
        <div className={styles.title}>设备信息</div>
        <Form
          form={form}
          data={formData}
          row={{ gutter: 24 }}
          col={{ span: 12 }}
          labelAlign="left"
          onFinish={handleFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 18 } }}
          onChange={onValuesChange}
        />
        {!!deviceInfo?.length && (
          <>
            <div className={styles.title}>设备数据</div>
            <ul className={styles.list}>
              {deviceInfo?.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <li key={index} className={styles.item}>
                  <span className={styles.label}>{item.dataName}</span>
                  <span className={styles.value}>{item.dataVal}</span>
                  <span className={styles.time}>{item.dataTime}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Drawer>
  )
}
