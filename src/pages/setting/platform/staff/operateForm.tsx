/*
 * @Author: linqibin
 * @Date: 2022-02-18 11:13:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 10:21:40
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Col, DatePicker, Input, Radio, Row, Space, TreeSelect } from 'antd'
import { Modal, Form, Upload, Select } from '@/components'
import { CredentialsTypes, Educations, Genders } from '@/assets/define/const'
import styles from './index.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { Regs } from '@/utils/check'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
const OperateForm: React.FC<{
  visible: boolean
  onCancel: () => void
  form: FormInstanceType
  employeeId?: number
  orgTree: any
  onFinish?: (values: any) => void
  avatar?: string
  onSuccess?: (res: string, url: string) => void
  confirmLoading: boolean
}> = ({
  visible,
  onCancel,
  form,
  employeeId,
  orgTree,
  onFinish,
  onSuccess,
  avatar,
  confirmLoading,
}) => {
  const { t } = useTranslation('platform')
  // const formData = useMemo(() => {
  //   return buildFormData(orgTree)
  // }, [orgTree])
  return (
    <Modal
      open={visible}
      //   onCancel={() => {
      //     setShowModal(false)
      //   }}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
      title={`${employeeId ? t('$编辑$') : t('$新增$')}${t('$员工信息$')}`}
      width={748}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        layout={{
          labelCol: {
            span: 6,
          },
          wrapperCol: {
            span: 16,
          },
        }}
        onFinish={onFinish}
        width="80%"
        style={{
          margin: 'auto',
        }}
        className={styles['form-layout']}
      >
        <Row gutter={0}>
          <Col span={11}>
            <Form.Item
              label={t('$员工头像$')}
              labelCol={{
                span: 8,
              }}
              wrapperCol={{
                span: 15,
              }}
            >
              <div
                style={{
                  paddingLeft: 8,
                }}
              >
                <Upload size={120} text={t('$上传头像$')} imgUrl={avatar} onSuccess={onSuccess} />
              </div>
            </Form.Item>
          </Col>
          <Col span={13}>
            <Form.Item
              label={t('$员工姓名$')}
              name="employeeName"
              labelCol={{
                span: 7,
              }}
              wrapperCol={{
                span: 15,
              }}
              rules={[
                {
                  required: true,
                },
              ]}
            >
              <Input placeholder={t('$请输入姓名$')} />
            </Form.Item>
            <Form.Item
              label={t('$性别$')}
              name="gender"
              labelCol={{
                span: 7,
              }}
              wrapperCol={{
                span: 15,
              }}
              rules={[
                {
                  required: true,
                  message: t('$请选择性别$'),
                },
              ]}
            >
              <Radio.Group>
                {Genders.map((item) => (
                  <Radio value={item.value} key={item.value}>
                    {item.label}
                  </Radio>
                ))}
              </Radio.Group>
            </Form.Item>
            <Form.Item
              label={t('$手机号码$')}
              name="mobile"
              labelCol={{
                span: 7,
              }}
              wrapperCol={{
                span: 15,
              }}
              rules={[
                {
                  required: true,
                },
                {
                  pattern: Regs.mobile,
                  message: t('$手机号码格式错误$'),
                },
              ]}
            >
              <Input placeholder={t('$请输入手机号码$')} />
            </Form.Item>
          </Col>
          <Col
            span={24}
            style={{
              marginTop: 20,
            }}
          >
            <Form.Item
              label={t('$机构$')}
              // name="employeeOrg"
              name="employeeOrgList"
              rules={[
                {
                  required: true,
                  message: t('$请选择机构$'),
                },
              ]}
              labelCol={{
                span: 4,
              }}
              wrapperCol={{
                span: 19,
              }}
            >
              <TreeSelect
                treeData={orgTree}
                treeDefaultExpandAll
                treeCheckable
                showCheckedStrategy="SHOW_PARENT"
                placeholder={t('$请选择机构$')}
                suffixIcon={null}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$职务$')}
              name="employeeJob"
              labelCol={{
                span: 8,
              }}
              wrapperCol={{
                span: 16,
              }}
              rules={[
                {
                  required: false,
                },
              ]}
            >
              <Input placeholder={t('$请输入职务$')} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label={t('$工号$')} name="employeeCode">
              <Input disabled placeholder={t('$自动生成$')} />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('$证件$')}
              required={false}
              labelCol={{
                span: 4,
              }}
              wrapperCol={{
                span: 19,
              }}
            >
              <Space.Compact
                style={{
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Form.Item
                  name="certificateType"
                  noStyle
                  rules={[
                    {
                      required: false,
                      message: t('$请选择证件类型$'),
                    },
                  ]}
                >
                  <Select
                    style={{
                      width: 170,
                    }}
                    placeholder={t('$请选择证件类型$')}
                    className="certificate-selector"
                    options={CredentialsTypes}
                  />
                </Form.Item>
                <Form.Item
                  name="certificateCode"
                  rules={[
                    {
                      required: false,
                      message: t('$请输入证件号码$'),
                    },
                  ]}
                  noStyle
                >
                  <Input
                    placeholder={t('$请输入证件号码$')}
                    className="certificate-input"
                    style={{
                      width: 'calc(100% - 170px)',
                    }}
                  />
                </Form.Item>
              </Space.Compact>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$籍贯$')}
              name="nativePlace"
              labelCol={{
                span: 8,
              }}
              wrapperCol={{
                span: 16,
              }}
              rules={[
                {
                  required: false,
                },
              ]}
            >
              <Input placeholder={t('$请输入籍贯$')} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$住址$')}
              name="address"
              rules={[
                {
                  required: false,
                },
              ]}
            >
              <Input placeholder={t('$请输入住址$')} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$出生日期$')}
              name="birthday"
              labelCol={{
                span: 8,
              }}
              wrapperCol={{
                span: 16,
              }}
              rules={[
                {
                  required: false,
                  message: t('$请选择出生日期$'),
                },
              ]}
            >
              <DatePicker
                placeholder={t('$请选择出生日期$')}
                style={{
                  width: '100%',
                }}
                disabledDate={(cur) => {
                  return cur && dayjs().isBefore(cur)
                }}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label={t('$学历$')}
              name="employeeEducation"
              rules={[
                {
                  required: false,
                  message: t('$请选择学历$'),
                },
              ]}
            >
              <Select options={Educations} placeholder={t('$请选择学历$')} />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('$备注$')}
              name="remark"
              labelCol={{
                span: 4,
              }}
              wrapperCol={{
                span: 19,
              }}
            >
              <Input.TextArea rows={4} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default OperateForm
