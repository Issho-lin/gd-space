/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 17:12:39
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button, Empty, Form, Modal, Search, Select } from '@/components'
import { Checkbox, Col, Input, Row } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CheckboxChangeEvent } from 'antd/es/checkbox'
import type { CheckboxValueType } from 'antd/es/checkbox/Group'
import styles from './addModel.module.less'
import { useApi } from '@/hooks'
interface checkType {
  label: string
  value: number
}
const CheckboxGroup = Checkbox.Group

const AddModel: React.FC<{
  onFinish: (values: any, clear: () => void) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  edit?: boolean
  projectOptions: any[]
  confirmLoading?: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, edit, projectOptions, confirmLoading }) => {
  const [sourceData, setSourceData] = useState<checkType[]>([])
  const [sourceSelData, setSourceSelData] = useState<CheckboxValueType[]>([])
  const [targetData, setTargetData] = useState<checkType[]>([])
  const [targetSelData, setTargetSelData] = useState<CheckboxValueType[]>([])

  const [sourceSearchKey, setSourceSearchKey] = useState('')
  const [targetSearchKey, setTargetSearchKey] = useState('')
  const [sourceSearchVal, setSourceSearchVal] = useState('')
  const [targetSearchVal, setTargetSearchVal] = useState('')

  const { useDeviceListApi } = useApi('Irrigation')
  const { deviceList, setDeviceList, getIrrigationDeviceList } = useDeviceListApi()
  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<number>()
  useEffect(() => {
    if (projectId) {
      getIrrigationDeviceList({ projectId: projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  //回路列表
  useEffect(() => {
    if (deviceList) {
      console.log('=====', deviceList)
      setSourceData(
        deviceList?.map((item: any) => {
          return {
            label: item.deviceName,
            value: item.id,
          }
        }),
      )
    }
  }, [deviceList])

  useEffect(() => {
    console.log('----', sourceData)
  }, [sourceData])

  const onChangeProject = useCallback((values, option) => {
    setSourceData([])
    setTargetData([])
    setTargetSelData([])
    setSourceSelData([])
    setProjectId(values)
    setProjectName(option.label)
  }, [])

  const showSourceData = useMemo(() => {
    if (!sourceSearchVal) {
      return sourceData
    }
    return sourceData.filter((item) => item.label.includes(sourceSearchVal))
  }, [sourceData, sourceSearchVal])

  const showTargetData = useMemo(() => {
    if (!targetSearchVal) {
      return targetData
    }
    return targetData.filter((item) => item.label.includes(targetSearchVal))
  }, [targetData, targetSearchVal])

  const [checkAll, setCheckAll] = useState(false)
  const [indeterminate, setIndeterminate] = useState(false)
  const [isCheck, setIsCheck] = useState(false)

  useEffect(() => {
    if (showSourceData.length) {
      setIndeterminate(!!sourceSelData.length && sourceSelData.length < showSourceData.length)
      setCheckAll(sourceSelData.length === showSourceData.length)
    } else {
      setIndeterminate(false)
      setCheckAll(false)
    }
  }, [showSourceData.length, sourceSelData.length])

  //全选
  const onCheckAllChange = useCallback(
    (e: CheckboxChangeEvent) => {
      // setCheckAll(e.target.checked)
      const ary = showSourceData.map((item) => item.value)
      setSourceSelData(e.target.checked ? ary : [])
    },
    [showSourceData],
  )

  const onSourceSelChange = useCallback((list) => {
    setSourceSelData([...list]) //number[]

    //全选
    // setCheckAll(list.length === sourceData?.length)
  }, [])

  const onTargetSelChange = useCallback((list) => {
    setTargetSelData([...list])
  }, [])

  //Target+ source-
  const handleTargetData = useCallback(() => {
    const ary = sourceData.filter((item) => !sourceSelData.includes(item.value))
    setSourceData([...ary])

    const sourceSelOption: any = sourceData.filter((item) => sourceSelData.includes(item.value))
    setTargetData([...sourceSelOption, ...targetData])

    setTargetSelData([])
    setSourceSelData([])
    // setCheckAll(false)
  }, [sourceData, sourceSelData, targetData])

  //Target- source+
  const handleSourceData = useCallback(() => {
    const ary = targetData.filter((item) => !targetSelData.includes(item.value))
    setTargetData([...ary])

    const targetSelOption: any = targetData.filter((item) => targetSelData.includes(item.value))
    setSourceData([...targetSelOption, ...sourceData])

    setTargetSelData([])
    setSourceSelData([])
    // setCheckAll(false)
  }, [sourceData, targetData, targetSelData])

  const clearTargetData = useCallback(() => {
    if (deviceList?.length === 0) {
      return
    }
    setSourceData([...sourceData, ...targetData])
    setTargetData([])
    setTargetSelData([])
    setSourceSelData([])
    // setCheckAll(false)
  }, [deviceList?.length, sourceData, targetData])

  const onModelCancel = useCallback(() => {
    onCancel()
    setSourceData([])
    setTargetData([])
    setTargetSelData([])
    setSourceSelData([])
    setDeviceList([])
    // setIsCheck(false)
    setProjectId(undefined)
  }, [onCancel, setDeviceList])

  const onIsOk = useCallback(() => {
    setIsCheck(true)
    onOk?.()

    setTimeout(() => {
      setIsCheck(false)
    }, 500)
  }, [onOk])

  const onFormFinish = useCallback(
    (values) => {
      const deviceIds: any[] = []
      targetData.forEach((item: any) => {
        deviceIds.push(item.value)
      })

      onFinish(
        {
          ...values,
          deviceIds,
          projectId,
          projectName,
          id: edit ? form.getFieldValue('id') : undefined,
        },
        onModelCancel,
      )
    },
    [edit, form, onFinish, onModelCancel, projectId, projectName, targetData],
  )

  //校验回路
  const validateTransfer = useCallback(() => {
    console.log('----')

    if (targetData.length === 0 && isCheck) {
      return Promise.reject(new Error('请选择回路列表'))
    } else {
      return Promise.resolve()
    }
  }, [isCheck, targetData.length])

  //编辑分组
  useEffect(() => {
    if (edit) {
      setProjectId(form.getFieldValue('projectId'))
      setProjectName(form.getFieldValue('projectName'))
    }
  }, [edit, form])

  //编辑时设置穿梭框两边回路列表
  useEffect(() => {
    if (edit && deviceList.length > 0) {
      const targetIdList = (form.getFieldValue('deviceIds')?.split(',') || [])?.map(
        (item: string) => {
          return parseInt(item, 10)
        },
      )

      const sourse = deviceList.filter((item: any) => !targetIdList.includes(item.id))
      const target = deviceList.filter((item: any) => targetIdList.includes(item.id))

      setSourceData(
        sourse?.map((item: any) => {
          return { label: item.deviceName, value: item.id }
        }),
      )
      setTargetData(
        target?.map((item: any) => {
          return { label: item.deviceName, value: item.id }
        }),
      )
    }
  }, [edit, form, deviceList])

  useEffect(() => {
    if (!showModal) {
      setSourceSearchKey('')
      setSourceSearchVal('')
      setTargetSearchKey('')
      setTargetSearchVal('')
    }
  }, [showModal])

  return (
    <Modal
      open={showModal}
      onOk={onIsOk}
      onCancel={onModelCancel}
      title={edit ? '编辑分组' : '新建分组'}
      width={960}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 18 } }}
        onFinish={onFormFinish}
        className={styles['add-form']}
        // width={590}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          key={1}
          name={['projectId']}
          fieldKey={['SELECT']}
          label={'项目名称'}
          rules={[{ required: true, message: '请选择项目名称' }]}
          colon={false}
        >
          <Select
            disabled={edit}
            placeholder={'请选择项目名称'}
            options={projectOptions}
            onChange={onChangeProject}
          />
        </Form.Item>

        <Form.Item
          key={2}
          name={['groupName']}
          fieldKey={['INPUT']}
          label={'分组名称'}
          rules={[{ required: true, message: '请输入分组名称' }]}
          colon={false}
        >
          <Input placeholder={'请输入分组名称'} maxLength={50} />
        </Form.Item>

        <Form.Item
          key={3}
          name={['remark']}
          fieldKey={['INPUT']}
          label={'备注'}
          rules={[{ required: false }]}
          colon={false}
        >
          <Input placeholder={'请输入备注'} maxLength={200} />
        </Form.Item>

        <Form.Item
          key={4}
          name={['deviceIds']}
          fieldKey={['TRANSFER']}
          label={'设备列表'}
          rules={[{ required: true, validator: validateTransfer, message: '请选择设备列表' }]}
          colon={false}
        >
          <div className={styles.transfer}>
            <div className={styles.top}>
              <div>
                <Checkbox
                  onChange={onCheckAllChange}
                  checked={checkAll}
                  indeterminate={indeterminate}
                  disabled={deviceList.length === 0}
                >
                  全选
                </Checkbox>
              </div>
              <div
                onClick={clearTargetData}
                className={deviceList.length === 0 ? styles.disabled : ''}
              >
                清空
              </div>
            </div>

            <div className={styles.data}>
              <div className={styles.source}>
                <div className={styles.title}>选择设备</div>
                <Search
                  value={sourceSearchKey}
                  onChange={(e) => setSourceSearchKey(e.target.value)}
                  placeholder="输入关键字搜索"
                  style={{ width: 'calc(100% - 16px)', marginBottom: 10 }}
                  onSearch={(v) => {
                    setSourceSearchVal(v)
                    setSourceSelData([])
                  }}
                />
                {/* <CheckboxGroup
                  options={showSourceData}
                  value={sourceSelData}
                  onChange={onSourceSelChange}
                /> */}
                <CheckboxGroup value={sourceSelData} onChange={onSourceSelChange}>
                  <Row>
                    {showSourceData?.map((item) => {
                      return (
                        <Col span={24} key={item.value}>
                          <Checkbox value={item.value}>{item.label}</Checkbox>
                        </Col>
                      )
                    })}
                  </Row>
                </CheckboxGroup>

                {showSourceData?.length === 0 && (
                  // <div className={styles.noData}>
                  //   <img src={requireImage('@/assets/img/common/empty.png')} alt="" />
                  //   <span className={styles.text}>暂无数据</span>
                  // </div>
                  <Empty height={60} />
                )}
              </div>

              <div className={styles.target}>
                <div className={styles.title}>已选设备</div>
                <Search
                  value={targetSearchKey}
                  onChange={(e) => setTargetSearchKey(e.target.value)}
                  placeholder="输入关键字搜索"
                  style={{ width: 'calc(100% - 16px)', marginBottom: 10 }}
                  onSearch={(v) => {
                    setTargetSearchVal(v)
                    setTargetSelData([])
                  }}
                />
                {/* <CheckboxGroup
                  options={showTargetData}
                  value={targetSelData}
                  onChange={onTargetSelChange}
                /> */}
                <CheckboxGroup value={targetSelData} onChange={onTargetSelChange}>
                  <Row>
                    {showTargetData?.map((item) => {
                      return (
                        <Col span={24} key={item.value}>
                          <Checkbox value={item.value}>{item.label}</Checkbox>
                        </Col>
                      )
                    })}
                  </Row>
                </CheckboxGroup>

                {showTargetData.length === 0 && (
                  // <div className={styles.noData}>
                  //   <img src={requireImage('@/assets/img/common/empty.png')} alt="" />
                  //   <span className={styles.text}>暂无数据</span>
                  // </div>
                  <Empty height={60} />
                )}
              </div>
              <div className={styles.operation}>
                <Button
                  className={styles.toRight}
                  disabled={sourceSelData.length === 0}
                  onClick={handleTargetData}
                >
                  &gt;
                </Button>
                <Button
                  className={styles.toLeft}
                  disabled={targetSelData.length === 0}
                  onClick={handleSourceData}
                >
                  &lt;
                </Button>
              </div>
            </div>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddModel
