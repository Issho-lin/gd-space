/*
 * @Author: linqibin
 * @Date: 2024-07-26 16:59:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 14:43:14
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select, Button, Icon, Text } from '@components'
import { useApi } from '@hooks'
import { Cascader, Form, type FormInstance, Input, Row, TimePicker } from 'antd'
import dayjs from 'dayjs'
import React, { type Key, useEffect, useMemo } from 'react'

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  projectId?: number
  form: FormInstance
  onFinish?: (data: any) => void
  confirmLoading?: boolean
  title?: string
}

const CreateModal: React.FC<IProps> = ({
  visible,
  onCancel,
  projectId,
  form,
  onFinish,
  confirmLoading,
  title,
}) => {
  const { useAreaBuildFloorTree } = useApi('ElectronicMap')
  const { getAreaBuildFloorTree, floorTree } = useAreaBuildFloorTree()

  useEffect(() => {
    if (!projectId) {
      return
    }
    getAreaBuildFloorTree({ projectId, hasFloor: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  //员工数据
  const {
    WorkOrderProcess: { useEmployeeUser },
  } = useApi('Facility')

  const { getEmployeeUser, employeeUser } = useEmployeeUser()

  useEffect(() => {
    if (!projectId) {
      return
    }
    getEmployeeUser({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const staffList = useMemo(() => {
    return employeeUser.map((item) => ({
      label: item.userName,
      value: item.userId,
      extra: item.mobile,
    }))
  }, [employeeUser])

  const onChangePerson = (
    _v: string,
    opt: any,
    phoneKey: string | Key[],
    personKey: string | Key[],
  ) => {
    // console.log(v, opt, key)
    const telephone = opt.extra
    const personName = opt.label
    form.setFieldValue(phoneKey, telephone)
    form.setFieldValue(personKey, personName)
  }

  const onSubmit = (data: any) => {
    const [areaCode, buildingId] = data.address
    const areaItem = floorTree.find((item) => item.key === areaCode)
    const buildItem = areaItem?.children?.find((item) => item.key === buildingId)

    const [startTime, endTime] = data.time.map((item) => dayjs(item).format('HH:mm'))

    const params = {
      projectId,
      areaCode: areaItem?.dataId,
      areaName: areaItem?.title,
      buildingId: buildItem?.dataId ?? null,
      buildingName: buildItem?.title ?? '',
      startTime,
      endTime,
      dutyLeaderId: data.dutyLeaderId,
      dutyLeader: data.dutyLeader,
      telephone: data.telephone,
      personList: data.personList,
    }
    onFinish?.(params)
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  return (
    <Modal
      width={600}
      title={title}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 15 }} onFinish={onSubmit}>
        <Form.Item
          label="值班地点"
          name="address"
          rules={[{ required: true, message: '请选择值班地点' }]}
        >
          <Cascader options={floorTree} placeholder="请选择区域/楼栋" />
        </Form.Item>
        <Form.Item
          label="值班时间"
          name="time"
          rules={[{ required: true, message: '请选择值班时间' }]}
        >
          <TimePicker.RangePicker style={{ width: '100%' }} format="HH:mm" showSecond={false} />
        </Form.Item>
        <Form.Item
          label="值班领导"
          name="dutyLeaderId"
          rules={[{ required: true, message: '请选择值班领导' }]}
        >
          <Select
            options={staffList}
            showSearch
            optionFilterProp="label"
            placeholder="请选择值班领导"
            onChange={(v, o) => onChangePerson(v, o, 'telephone', 'dutyLeader')}
          />
        </Form.Item>
        <Form.Item label="值班领导" name="dutyLeader" style={{ display: 'none' }}>
          <Text />
        </Form.Item>
        <Form.Item
          label="联系电话"
          name="telephone"
          rules={[{ required: true, message: '请输入联系电话' }]}
        >
          <Input placeholder="自动根据值班领导显示联系方式" />
        </Form.Item>
        <Form.List name="personList" initialValue={[{}]}>
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }, index) => {
                return (
                  <React.Fragment key={key}>
                    <Row style={{ position: 'relative' }}>
                      <Form.Item
                        {...restField}
                        name={[name, 'personId']}
                        label={`值班人员${index + 1}`}
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: '请选择值班人员' }]}
                      >
                        <Select
                          options={staffList}
                          showSearch
                          optionFilterProp="label"
                          placeholder="请选择值班人员"
                          onChange={(v, o) =>
                            onChangePerson(
                              v,
                              o,
                              ['personList', name, 'telephone'],
                              ['personList', name, 'personName'],
                            )
                          }
                        />
                      </Form.Item>
                      {index > 0 && (
                        <a
                          onClick={() => remove(index)}
                          style={{ position: 'absolute', right: '36px', top: '2px' }}
                        >
                          <Icon name="delete" size={16} />
                        </a>
                      )}
                    </Row>
                    <Form.Item
                      {...restField}
                      name={[name, 'personName']}
                      style={{ display: 'none' }}
                    >
                      <Text />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, 'telephone']}
                      label={`联系电话${index + 1}`}
                      rules={[{ required: true, message: '请输入联系电话' }]}
                    >
                      <Input placeholder="自动根据值班人员显示联系方式" />
                    </Form.Item>
                  </React.Fragment>
                )
              })}
              <Button
                type="dashed"
                dashedPrimary={true}
                style={{ margin: '20px auto', width: '60%' }}
                icon="add"
                onClick={() => add()}
              >
                添加值班人员
              </Button>
            </>
          )}
        </Form.List>
      </Form>
    </Modal>
  )
}
export default CreateModal
