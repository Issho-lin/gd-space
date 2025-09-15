/*
 * @Author: linqibin
 * @Date: 2023-07-25 09:46:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:02:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetLedger } from '@/api/facility'
import {
  Button,
  Empty,
  Form,
  Modal,
  Select,
  SubTitle,
  UploadFile,
  UploadPicture,
} from '@/components'
import { useApi } from '@/hooks'
import DetailLayout from '@/layouts/detail'
import { Regs } from '@/utils/check'
import { QuestionCircleOutlined } from '@ant-design/icons'
import type { FormInstance } from 'antd'
import { Col, DatePicker, Divider, Input, Row, Space, Tooltip, Typography } from 'antd'
import dayjs from 'dayjs'
import { useEffect } from 'react'
import styles from './create.module.less'

interface IP {
  id?: number
  action: 'add' | 'edit'
  getForm?: (form: FormInstance) => void
  imagePath?: string
}

const CreateSupplier: React.FC<IP> = ({ id, action, getForm, imagePath }) => {
  const {
    AssetSupplier: { useAssetSupplierTypeList, useAssetSupplierApi },
  } = useApi('Facility')
  const { getSupplierTypeList, supplierTypeList } = useAssetSupplierTypeList()
  const { addOrEditSupplier } = useAssetSupplierApi()

  useEffect(() => {
    getSupplierTypeList()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [form] = Form.useForm()

  const [modal, contextHolder] = Modal.useModal()

  const onFinish = (value: any) => {
    console.log(value)
    addOrEditSupplier.run(
      {
        ...value,
        id,
        filePath: value.filePath?.join?.(','),
        contracts: value.contracts?.map((item: any) => ({
          ...item,
          contractStartDate: dayjs(item.contractStartDate).format('YYYY-MM-DD'),
          contractEndDate: dayjs(item.contractEndDate).format('YYYY-MM-DD'),
          fileName: item.contractFiles?.name,
          filePath: item.contractFiles?.url,
          contractFiles: undefined,
        })),
      },
      () => {
        history.back()
      },
    )
  }

  useEffect(() => {
    getForm?.(form)
  }, [form, getForm])

  return (
    <DetailLayout
      title={(action === 'add' ? '新增' : '编辑') + '供应商'}
      mode="submit"
      onSubmit={() => form.submit()}
      confirmLoading={addOrEditSupplier.loading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
        style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
        onFinish={onFinish}
      >
        <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>基本信息</SubTitle>
        <Row>
          <Col span={12}>
            <Form.Item
              label="供应商类型"
              name="supplierType"
              rules={[{ required: true, message: '请选择供应商类型' }]}
            >
              <Select options={supplierTypeList} placeholder="请选择供应商类型" />
            </Form.Item>
            <Form.Item label="供应商简称" name="supplierShortName">
              <Input placeholder="输入供应商简称" maxLength={50} autoComplete="off" />
            </Form.Item>
            <Form.Item
              label="通讯地址"
              name="address"
              required
              rules={[
                {
                  validator: (_, value) => {
                    if (!value || !value.trim()) {
                      return Promise.reject(new Error('请输入通讯地址'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Input placeholder="输入通讯地址" maxLength={200} autoComplete="off" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="供应商名称"
              name="supplierName"
              required
              rules={[
                {
                  validator: (_, value) => {
                    if (!value || !value.trim()) {
                      return Promise.reject(new Error('请输入供应商名称'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Input placeholder="输入供应商名称" maxLength={100} autoComplete="off" />
            </Form.Item>
            <Form.Item
              label="统一社会信用代码"
              name="creditCode"
              required
              rules={[
                {
                  validator: (_, value) => {
                    if (!value || !value.trim()) {
                      return Promise.reject(new Error('请输入统一社会信用代码'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Input placeholder="输入信用代码" autoComplete="off" />
            </Form.Item>
            <Form.Item label="公司网址" name="website">
              <Input placeholder="输入网址" maxLength={200} autoComplete="off" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label="公司简介"
              name="profile"
              labelCol={{ span: 3 }}
              wrapperCol={{ span: 19 }}
            >
              <Input.TextArea rows={6} placeholder="输入备注" maxLength={200} showCount />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item label="上传图片" labelCol={{ span: 3 }} wrapperCol={{ span: 20 }}>
              <Space>
                <Form.Item name="filePath" noStyle>
                  <UploadPicture
                    maxCount={1}
                    uploadUrl={AssetLedger.AssetLedgerUploadUrl}
                    imagePath={imagePath}
                    accept="image/jpeg,image/jpg,image/png"
                  />
                </Form.Item>
                <span>公司Logo 支持jpg,png格式，最多可上传1张</span>
              </Space>
            </Form.Item>
          </Col>
        </Row>
        <Divider type="horizontal" />
        <Form.List name="contactss" initialValue={[{}]}>
          {(fields, { add, remove }) => {
            return (
              <>
                <Row justify="space-between" align="middle" style={{ marginBottom: 20 }}>
                  <SubTitle style={{ fontSize: 15 }}>联系人信息</SubTitle>
                  <Button
                    type="primary"
                    disabled={fields.length >= 10}
                    onClick={() => add()}
                    style={{ float: 'right' }}
                  >
                    新增
                  </Button>
                </Row>
                <Row className={styles.thead}>
                  <Col span={3}>序号</Col>
                  <Col span={6}>
                    <span className={styles.required}>联系人姓名</span>
                  </Col>
                  <Col span={6}>
                    <span className={styles.required}>手机号</span>
                  </Col>
                  <Col span={6}>
                    <span className={styles.required}>职位</span>
                  </Col>
                  <Col span={3}>操作</Col>
                </Row>
                <Row className={styles.tbody} style={{ width: '100%' }}>
                  {fields.length > 0 ? (
                    fields.map((field, index) => {
                      return (
                        <Row key={field.key} className={styles.tr}>
                          <Col className={styles.td} span={3}>
                            {index + 1}
                          </Col>
                          <Col className={styles.td} span={6}>
                            <Form.Item
                              name={[field.name, 'contactsName']}
                              wrapperCol={{ span: 24 }}
                              required
                              rules={[
                                {
                                  validator: (_, value) => {
                                    if (!value || !value.trim()) {
                                      return Promise.reject(new Error(' '))
                                    }
                                    return Promise.resolve()
                                  },
                                },
                              ]}
                            >
                              <Input maxLength={20} autoComplete="off" />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={6}>
                            <Form.Item
                              name={[field.name, 'contactsMobile']}
                              wrapperCol={{ span: 24 }}
                              required
                              rules={[
                                {
                                  validator: (_, value) => {
                                    if (!value || !value.trim() || !Regs.mobile.test(value)) {
                                      return Promise.reject(new Error(' '))
                                    }

                                    return Promise.resolve()
                                  },
                                },
                              ]}
                            >
                              <Input autoComplete="off" />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={6}>
                            <Form.Item
                              name={[field.name, 'contactsPosition']}
                              wrapperCol={{ span: 24 }}
                              required
                              rules={[
                                {
                                  validator: (_, value) => {
                                    if (!value || !value.trim()) {
                                      return Promise.reject(new Error(' '))
                                    }
                                    return Promise.resolve()
                                  },
                                },
                              ]}
                            >
                              <Input maxLength={50} autoComplete="off" />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={3}>
                            <a
                              onClick={() => {
                                modal.confirm({
                                  title: '是否删除联系人信息',
                                  centered: true,
                                  onOk: () => {
                                    remove(field.name)
                                  },
                                })
                              }}
                            >
                              删除
                            </a>
                          </Col>
                        </Row>
                      )
                    })
                  ) : (
                    <Empty style={{ padding: 30 }} />
                  )}
                </Row>
              </>
            )
          }}
        </Form.List>
        <Form.List name="contracts" initialValue={[{}]}>
          {(fields, { add, remove }) => {
            return (
              <>
                <Row
                  justify="space-between"
                  align="middle"
                  style={{ marginTop: 40, marginBottom: 20 }}
                >
                  <SubTitle style={{ fontSize: 15 }}>合同信息</SubTitle>
                  <Button
                    type="primary"
                    disabled={fields.length >= 10}
                    onClick={() => add()}
                    style={{ float: 'right' }}
                  >
                    新增
                  </Button>
                </Row>
                <Row className={styles.thead}>
                  <Col className={styles.td} span={2}>
                    序号
                  </Col>
                  <Col className={styles.td} span={5}>
                    <span className={styles.required}>合同编号</span>
                  </Col>
                  <Col className={styles.td} span={5}>
                    <span className={styles.required}>合同开始时间</span>
                  </Col>
                  <Col className={styles.td} span={5}>
                    <span className={styles.required}>合同结束时间</span>
                  </Col>
                  <Col className={styles.td} span={5}>
                    <Space>
                      <span>附件</span>
                      <Tooltip title="支持jpg、png、pdf、doc格式，最多可上传1个">
                        <Typography.Link href="#API">
                          <QuestionCircleOutlined />
                        </Typography.Link>
                      </Tooltip>
                    </Space>
                  </Col>
                  <Col className={styles.td} span={2}>
                    操作
                  </Col>
                </Row>
                <Row className={styles.tbody} style={{ width: '100%' }}>
                  {fields.length > 0 ? (
                    fields.map((field, index) => {
                      return (
                        <Row key={field.key} className={styles.tr}>
                          <Col className={styles.td} span={2}>
                            {index + 1}
                          </Col>
                          <Col className={styles.td} span={5}>
                            <Form.Item
                              name={[field.name, 'contractNumber']}
                              wrapperCol={{ span: 24 }}
                              required
                              rules={[
                                {
                                  validator: (_, value) => {
                                    if (!value || !value.trim()) {
                                      return Promise.reject(new Error(' '))
                                    }
                                    return Promise.resolve()
                                  },
                                },
                              ]}
                            >
                              <Input autoComplete="off" />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={5}>
                            <Form.Item
                              name={[field.name, 'contractStartDate']}
                              wrapperCol={{ span: 24 }}
                              rules={[{ required: true, message: ' ' }]}
                            >
                              <DatePicker style={{ width: '100%' }} />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={5}>
                            <Form.Item
                              name={[field.name, 'contractEndDate']}
                              wrapperCol={{ span: 24 }}
                              rules={[{ required: true, message: ' ' }]}
                            >
                              <DatePicker style={{ width: '100%' }} />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={5}>
                            <Form.Item name={[field.name, 'contractFiles']} noStyle>
                              <UploadFile
                                maxCount={1}
                                uploadUrl={AssetLedger.AssetLedgerUploadUrl}
                                withName={true}
                                imagePath={imagePath}
                                mintype={['jpg', 'png', 'pdf', 'doc', 'docx']}
                              />
                            </Form.Item>
                          </Col>
                          <Col className={styles.td} span={2}>
                            <a
                              onClick={() => {
                                modal.confirm({
                                  title: '是否删除合同信息',
                                  centered: true,
                                  onOk: () => {
                                    remove(field.name)
                                  },
                                })
                              }}
                            >
                              删除
                            </a>
                          </Col>
                        </Row>
                      )
                    })
                  ) : (
                    <Empty style={{ padding: 30 }} />
                  )}
                </Row>
              </>
            )
          }}
        </Form.List>
      </Form>
      {contextHolder}
    </DetailLayout>
  )
}
export default CreateSupplier
