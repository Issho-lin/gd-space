/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:44:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:58:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select, SubTitle } from '@/components'
import MainWithCard from '@/layouts/withCard'
import { Cascader, Radio, Col, Divider, Input, InputNumber, Row, Space, Tag } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CheckedList } from '../../../components/PersonSelect'
import PersonSelect from '../../../components/PersonSelect'
import styles from './add.module.less'
import {
  ExpirationDateOpt,
  hoursOptions,
  PurchaseDateOpt,
  reconcileCheckedResponsive,
} from './const'
import { useApi, useLocation } from '@/hooks'
// import type { ResTree } from '@/api/facility/asset/expire'

// function reconcileCheckedResponsive(options: ResTree[], ids: number[] = []) {
//   options.forEach((item) => {
//     ids.push(item.id)
//     if (item.children?.length) {
//       reconcileCheckedResponsive(item.children, ids)
//     }
//   })
// }

const AddMaturityScene: React.FC = () => {
  const {
    query: { id },
  } = useLocation<{ id: number }>()

  const navigate = useNavigate()

  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  // 资产分类
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { getAssetClassifyTree, assetClassifyOptions } = useAssetClassifyApi()

  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])

  const [form] = Form.useForm()

  const [showPerson, setShowPerson] = useState(false)

  const [messageType, setMessageType] = useState<string>()

  const onOpenPersonSelect = () => {
    setShowPerson(true)
  }

  const [personList, setPersonList] = useState<CheckedList[]>([])
  const onPersonSelect = (value: any) => {
    console.log(value)
    setPersonList(value)
    setShowPerson(false)
  }

  const onDeletePerson = (item: CheckedList) => {
    setPersonList((list) => list.filter((key) => !(key.id === item.id && key.type === item.type)))
  }

  const [classificationList, setClassificationList] = useState<any[]>([])

  const onChangeClassify = (v: any, options: any[]) => {
    console.log(v, options)
    const list = options.map((item) => {
      const { value, code, label } = item[item.length - 1]
      return {
        classificationId: value,
        code,
        label,
      }
    })

    console.log(list)

    setClassificationList(list)
  }

  const {
    AssetExpire: { useAssetExpireApi },
  } = useApi('Facility')
  const {
    addAssetExpireConfig,
    updateAssetExpireConfig,
    getAssetExpireConfigDetail,
    assetExpireConfigDetail,
  } = useAssetExpireApi()

  useEffect(() => {
    if (!id) {
      return
    }
    getAssetExpireConfigDetail({ id })
  }, [getAssetExpireConfigDetail, id])

  useEffect(() => {
    if (!assetExpireConfigDetail) {
      return
    }
    const classificationListIds = reconcileCheckedResponsive(assetExpireConfigDetail.treeList ?? [])

    console.log(classificationListIds)
    setClassificationList(
      assetExpireConfigDetail.classificationList?.map((item) => ({
        classificationId: item.classificationId,
        code: item.code,
        label: item.label,
      })) ?? [],
    )

    setMessageType(`${assetExpireConfigDetail.messageType ?? 0}`)

    form.setFieldsValue({
      projectId: assetExpireConfigDetail.projectId,
      purchaseDate: assetExpireConfigDetail.expireNode?.split('+')?.[0],
      expirationDate: assetExpireConfigDetail.expireNode?.split('+')?.[1],
      sceneName: assetExpireConfigDetail.sceneName,
      messageType: `${assetExpireConfigDetail.messageType}`,
      daysBeforeExpire: assetExpireConfigDetail.daysBeforeExpire,
      messageReminderTime: assetExpireConfigDetail.messageReminderTime,
      classificationList: classificationListIds,
    })
    setPersonList(
      assetExpireConfigDetail.notifierList.map((item) => {
        if (item.employeeId) {
          return {
            key: `employee_${item.employeeId}`,
            id: item.employeeId,
            code: item.employeeCode,
            name: item.employeeName,
            type: 'employee',
            _id: item.id,
          }
        }
        return {
          key: `role_${item.roleId}`,
          id: item.roleId,
          code: item.roleCode,
          name: item.roleName,
          type: 'role',
          _id: item.id,
        }
      }),
    )
  }, [assetExpireConfigDetail, form])

  const onFinish = (values: any) => {
    console.log(values)

    const staffList = personList
      .filter((item) => item.type === 'employee')
      .map((item) => ({
        employeeId: item.id,
        employeeName: item.name,
        employeeCode: item.code,
        selectDimension: 0,
        id: item._id,
      }))

    const roleList = personList
      .filter((item) => item.type === 'role')
      .map((item) => ({
        roleId: item.id,
        roleName: item.name,
        roleCode: item.code,
        selectDimension: 1,
        id: item._id,
      }))

    const projectName = projectOptions.find((item) => item.value === values.projectId)?.label

    const params = {
      ...values,
      projectName,
      expireNode: `${values.purchaseDate}+${values.expirationDate}`,
      purchaseDate: undefined,
      expirationDate: undefined,
    }

    if (id) {
      updateAssetExpireConfig.run(
        {
          id,
          ...params,
          classificationList: classificationList.map((item) => ({
            ...item,
            maturityAlertSettingsId: id,
          })),
          notifierList: [...staffList, ...roleList],
        },
        () => {
          navigate('/facilities/asset/expire')
        },
      )
      return
    }
    addAssetExpireConfig.run(
      {
        ...params,
        classificationList,
        notifierList: [...staffList, ...roleList].map((item) => ({
          ...item,
          id: undefined,
        })),
      },
      () => {
        navigate('/facilities/asset/expire')
      },
    )
  }

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <SubTitle>{id ? '编辑' : '新增'}场景</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button
              type="primary"
              onClick={() => form.submit()}
              loading={addAssetExpireConfig.loading || updateAssetExpireConfig.loading}
            >
              保存
            </Button>
          </ButtonSeries>
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.content}>
        <Form
          form={form}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
          style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
        >
          <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>场景设置</SubTitle>
          <Row>
            <Col span={12}>
              <Form.Item
                label="项目名称"
                name="projectId"
                rules={[{ required: true, message: '请选择项目' }]}
              >
                <Select placeholder="请选择项目" options={projectOptions} />
              </Form.Item>
              <Form.Item label="到期节点" required className={styles['expire-node']}>
                <Row>
                  <Form.Item
                    name="purchaseDate"
                    noStyle
                    rules={[{ required: true, message: '请选择购置日期编码' }]}
                  >
                    <Select
                      placeholder="请选择购置日期编码"
                      options={PurchaseDateOpt}
                      style={{ width: 'calc(50% - 16px)' }}
                    />
                  </Form.Item>
                  <span className={styles.plus}>+</span>
                  <Form.Item
                    name="expirationDate"
                    noStyle
                    rules={[{ required: true, message: '请选择质保期编码' }]}
                  >
                    <Select
                      placeholder="请选择质保期编码"
                      options={ExpirationDateOpt}
                      style={{ width: 'calc(50% - 16px)' }}
                    />
                  </Form.Item>
                </Row>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="场景名称" name="sceneName" rules={[{ required: true }]}>
                <Input placeholder="请输入场景名称" maxLength={50} />
              </Form.Item>
              <Form.Item
                label="观察对象"
                name="classificationList"
                rules={[{ required: true, message: '请选择观察对象' }]}
              >
                <Cascader
                  options={assetClassifyOptions as any}
                  multiple
                  maxTagCount="responsive"
                  placeholder="请选择观察对象"
                  onChange={onChangeClassify}
                  showCheckedStrategy={Cascader.SHOW_CHILD}
                />
              </Form.Item>
            </Col>
          </Row>
          <Divider type="horizontal" />
          <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>消息提醒</SubTitle>
          <Row>
            <Col span={24}>
              <Form.Item label="消息类型" required labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                <Row align="middle">
                  <Form.Item
                    noStyle
                    name="messageType"
                    rules={[{ required: true, message: '请选择消息类型' }]}
                  >
                    <Radio.Group onChange={(e) => setMessageType(e.target.value)}>
                      <Radio value="0">到期提醒</Radio>
                      <Radio value="1">即将到期提醒</Radio>
                    </Radio.Group>
                  </Form.Item>
                  {messageType === '1' && (
                    <Space style={{ marginLeft: 20 }}>
                      <span>到期前</span>
                      <Form.Item
                        name="daysBeforeExpire"
                        noStyle
                        rules={[{ required: true, message: '请填写天数' }]}
                      >
                        <InputNumber min={0} />
                      </Form.Item>
                      <span>天</span>
                    </Space>
                  )}
                </Row>
              </Form.Item>
              <Form.Item label="消息提醒时间" labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                <Space>
                  <Form.Item noStyle name="messageReminderTime">
                    <Select options={hoursOptions} style={{ width: 200 }} />
                  </Form.Item>
                  <span>时</span>
                </Space>
              </Form.Item>
              <Form.Item
                label="消息接收人"
                required
                style={{ marginBottom: 6 }}
                labelCol={{ span: 3 }}
                wrapperCol={{ span: 21 }}
                name="notifierList"
                rules={[
                  {
                    validator: () => {
                      if (personList.length === 0) {
                        return Promise.reject(new Error('请选择消息接收人'))
                      }
                      return Promise.resolve()
                    },
                  },
                ]}
              >
                <a onClick={onOpenPersonSelect} style={{ marginLeft: 20 }}>
                  选择
                </a>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                labelCol={{ span: 3 }}
                wrapperCol={{ span: 21 }}
                label={<span style={{ opacity: 0 }} />}
                colon={false}
              >
                <Row>
                  {personList.map((item) => (
                    <Tag
                      key={`${item.type}-${item.id}`}
                      closable
                      onClose={() => onDeletePerson(item)}
                      color="blue"
                      style={{ marginBottom: 10 }}
                    >
                      {item.name}
                    </Tag>
                  ))}
                </Row>
              </Form.Item>
            </Col>
          </Row>
        </Form>
        <PersonSelect
          visible={showPerson}
          onCancel={() => setShowPerson(false)}
          onSubmit={onPersonSelect}
          selectedList={personList}
        />
      </div>
    </MainWithCard>
  )
}
export default AddMaturityScene
