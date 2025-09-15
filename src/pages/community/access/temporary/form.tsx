/*
 * @Author: linqibin
 * @Date: 2022-01-20 11:45:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 11:51:15
 * @Description: 临时人员管理-新增编辑表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Modal, Form, FaceUpload } from '@/components'
import { DatePicker, Input, Radio, Select, Space } from 'antd'
import { Genders, TemporaryUserTypes, CredentialsTypes } from '@/assets/define/const'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { Regs } from '@/utils/check'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'

const OperateForm: React.FC<{
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onSuccess?: () => void
  personId?: number
  showFaceUrl?: string
  faceUrl?: string
  projectName?: string
  onChangeProject?: (name: string) => void
  projectOptions?: OptionsType[]
}> = ({
  visible,
  onCancel,
  form,
  onSuccess,
  personId,
  showFaceUrl,
  faceUrl,
  projectName,
  onChangeProject,
  projectOptions,
}) => {
  const { useFetchIntervieweeOptionsApi } = useApi('Common')
  const { useAccessTemporaryApi } = useApi('AccessTemporary')
  const { dispatchAddOrUpdateTemporary, confirmLoading } = useAccessTemporaryApi()
  const { fetchIntervieweeOptions, intervieweeOptions } = useFetchIntervieweeOptionsApi()

  const [userPhoto, setUserPhoto] = useState<string>()

  const userId = useRef<string>()

  const [ISNoUserId, setISNoUserId] = useState(false)

  const onFinish = useCallback(
    (values) => {
      const [passStartTime, passEndTime] = values.passTime
      const _name = TemporaryUserTypes.filter((item) => item.value === values.personType)[0].label
      dispatchAddOrUpdateTemporary(
        {
          ...values,
          passStartTime: dayjs(passStartTime).format('YYYY-MM-DD HH:mm:ss'),
          passEndTime: dayjs(passEndTime).format('YYYY-MM-DD HH:mm:ss'),
          personId,
          passTime: undefined,
          faceUrl: userPhoto,
          projectName,
          userId: ['快递', '外卖'].includes(_name) ? null : values.userId || null,
        },
        onSuccess,
      )
    },
    [dispatchAddOrUpdateTemporary, onSuccess, personId, projectName, userPhoto],
  )

  const handleChangeProject = useCallback(
    (key, o) => {
      onChangeProject?.(o.children)
      if (key) {
        fetchIntervieweeOptions({
          orgId: key,
        })
        form.setFieldsValue({
          userId: undefined,
        })
      }
    },
    [fetchIntervieweeOptions, form, onChangeProject],
  )

  const disabledDate = useCallback((cur) => {
    return cur && dayjs().subtract(1, 'day').isAfter(cur)
  }, [])

  // const match = useMemo(() => {
  //   const userId = form.getFieldValue('userId')
  //   console.log(userId)
  //   return !intervieweeOptions.find(item => item.id === userId)
  // }, [form, intervieweeOptions])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    } else {
      const _projectId = form.getFieldValue('projectId')
      const _personType = form.getFieldValue('personType')

      if (_projectId) {
        fetchIntervieweeOptions({
          orgId: _projectId,
        })
      }

      if (_personType) {
        const name = TemporaryUserTypes.filter((item) => item.value === _personType)[0].label
        if (['快递', '外卖'].includes(name)) {
          setISNoUserId(true)
          form.setFieldsValue({ userId: null })
        } else {
          setISNoUserId(false)
        }
      }
    }
  }, [fetchIntervieweeOptions, form, visible])

  useEffect(() => {
    setUserPhoto(faceUrl)
  }, [faceUrl])

  useEffect(() => {
    if (intervieweeOptions.length) {
      userId.current = form.getFieldValue('userId')
      const match = intervieweeOptions.find((item) => `${item.id}` === `${userId.current}`)
      if (!match) {
        form.setFieldsValue({
          userId: undefined,
        })
      }
    }
  }, [form, intervieweeOptions])

  const handleChangePersonType = useCallback(
    (_key, o) => {
      if (['快递', '外卖'].includes(o.children)) {
        setISNoUserId(true)
        form.setFieldsValue({ userId: null })
      } else {
        setISNoUserId(false)
      }
    },
    [form],
  )

  return (
    <Modal
      open={visible}
      title={personId ? '编辑访客邀请' : '新增访客邀请'}
      width={588}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
      confirmLoading={confirmLoading}
      centered={true}
    >
      <Form
        width="100%"
        form={form}
        onFinish={onFinish}
        className={styles.form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          name="projectId"
          label="项目名称"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select placeholder="请选择项目" onChange={handleChangeProject}>
            {projectOptions?.map((item) => (
              <Select.Option value={item.value} key={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          name="personType"
          label="人员类型"
          rules={[{ required: true, message: '请选择人员类型' }]}
        >
          <Select
            placeholder="请选择人员类型"
            dropdownRender={(node) => {
              return <div className={styles['person-type-options']}>{node}</div>
            }}
            onChange={handleChangePersonType}
          >
            {TemporaryUserTypes.map((item) => (
              <Select.Option value={item.value} key={item.label}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="personName" label="临时人员姓名" rules={[{ required: true }]}>
          <Input placeholder="请输入姓名" />
        </Form.Item>
        {!ISNoUserId && (
          <Form.Item
            name="userId"
            label="被访人姓名"
            // rules={[{ required: true, message: '请选择被访人姓名' }]}
          >
            <Select
              showSearch
              placeholder="选择被访人姓名"
              // showArrow={false}
              optionFilterProp="children"
              // notFoundContent={null}
            >
              {intervieweeOptions.map((item) => (
                <Select.Option key={item.id} value={item.id}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )}
        <Form.Item name="gender" label="性别">
          <Radio.Group>
            {Genders.map((item) => (
              <Radio key={item.value} value={item.value} style={{ marginRight: 52 }}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
        <Form.Item label="人脸录入">
          <FaceUpload onSuccess={setUserPhoto} defaultImg={showFaceUrl} />
        </Form.Item>
        <Form.Item
          name="personPhone"
          label="手机号码"
          rules={[{ required: true }, { pattern: Regs.mobile, message: '手机号码格式错误' }]}
        >
          <Input placeholder="请输入手机号码" />
        </Form.Item>
        <Form.Item label="证件类型/号码">
          <Space.Compact>
            <Form.Item noStyle name="certificateType">
              {
                <Select placeholder="选择证件" allowClear style={{ width: 118, marginRight: 6 }}>
                  {CredentialsTypes.map((item) => (
                    <Select.Option key={item.value} value={item.value}>
                      {item.label}
                    </Select.Option>
                  ))}
                </Select>
              }
            </Form.Item>
            <Form.Item name="idCard" noStyle>
              <Input style={{ width: 190 }} placeholder="请输入证件号码" />
            </Form.Item>
          </Space.Compact>
        </Form.Item>
        <Form.Item
          name="passTime"
          label="有效通行时间"
          rules={[{ required: true, message: '请选择有效通行时间' }]}
        >
          <DatePicker.RangePicker
            placeholder={['开始时间', '结束时间']}
            style={{ width: '100%' }}
            showTime
            disabledDate={disabledDate}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default OperateForm
