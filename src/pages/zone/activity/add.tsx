/*
 * @Author: liuyue
 * @Date: 2024-11-04 14:49:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-20 16:34:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal, RichEditor, UploadPicture } from '@components'
import {
  Form,
  DatePicker,
  Input,
  InputNumber,
  Radio,
  Select,
  Switch,
  type FormInstance,
  Checkbox,
} from 'antd'
import { useCallback, useEffect } from 'react'
import dayjs from 'dayjs'
import PersonSelect from '../components/PersonSelect'
import { useProjectStore } from '@store/projects'
import styles from './add.module.less'
import { useUserStore } from '@store/user'
import { CONDITION_SET_OPTIONS } from './const'

const AddModal: React.FC<{
  onFinish: (values: any) => void
  form: FormInstance
  onCancel: () => void
  showModal: boolean
  id?: number
  confirmLoading?: boolean
}> = ({ onFinish, form, onCancel, showModal, id, confirmLoading }) => {
  const disabledDate = useCallback((cur) => {
    return cur && dayjs().subtract(1, 'day').isAfter(cur)
  }, [])

  const [projectList, projectMap] = useProjectStore((state) => [
    state.projectList,
    state.projectMap,
  ])

  const projectId = Form.useWatch('projectId', form)

  const isEnroll = Form.useWatch('isEnroll', form)

  const isApprove = Form.useWatch('isApprove', form)

  const imagePath = useUserStore((state) => state.imagePath)

  const onSubmit = (values: any) => {
    const [activityStartTime, activityEndTime] = values.activityTime.map((item) =>
      dayjs(item).format('YYYY-MM-DD HH:mm:ss'),
    )
    const [enrollStartTime, enrollEndTime] =
      values.enrollTime?.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) ?? []
    const params = {
      projectId: values.projectId,
      projectName: projectMap.get(values.projectId),
      activityName: values.activityName,
      activityAddress: values.activityAddress,
      activityStartTime,
      activityEndTime,
      isHotActivity: +values.isHotActivity,
      conditionSet: values.conditionSet.length > 1 ? 2 : values.conditionSet[0],
      isSignIn: +values.isSignIn,
      activityImage: values.activityImage.join(','),
      activityMethod: values.activityMethod,
      activityNotice: values.activityNotice,
      isEnroll: +values.isEnroll,
      personLimit: values.personLimit,
      enrollStartTime,
      enrollEndTime,
      isApprove: +values.isApprove,
      approvePersonList: values.approvePersonList?.map((item) => ({
        userId: item.id,
        userName: item.name,
        userPhone: item.mobile,
        type: item.type,
      })),
      messageNotice: typeof values.messageNotice === 'boolean' ? +values.messageNotice : undefined,
      // applicationMessage:
      //   typeof values.applicationMessage === 'boolean' ? +values.applicationMessage : undefined,
    }
    console.log(params)
    onFinish?.(params)
  }

  useEffect(() => {
    if (!showModal) {
      form.resetFields()
    }
  }, [form, showModal])

  return (
    <Modal
      open={showModal}
      onOk={() => form.submit()}
      onCancel={onCancel}
      title={id ? '编辑活动' : '新增活动'}
      width={860}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{
          span: 5,
        }}
        wrapperCol={{
          span: 16,
        }}
        onFinish={onSubmit}
        className={styles['add-form']}
        style={{ margin: 'auto' }}
      >
        <div className={styles.title}>活动信息</div>
        <Form.Item
          name="projectId"
          label="所属项目"
          colon={false}
          rules={[{ required: true, message: '请选择所属项目' }]}
        >
          <Select
            options={projectList}
            placeholder="请选择所属项目"
            showSearch
            optionFilterProp="label"
            onChange={() => {
              form.resetFields(['approvePersonList'])
            }}
          />
        </Form.Item>
        <Form.Item
          name="activityName"
          label="活动名称"
          rules={[{ required: true, message: '请输入活动名称' }]}
          colon={false}
        >
          <Input placeholder="请输入活动名称" maxLength={100} />
        </Form.Item>
        <Form.Item
          name="activityAddress"
          label="活动地点"
          rules={[{ required: true, message: '请输入活动地点' }]}
          colon={false}
        >
          <Input placeholder="请输入活动地点" maxLength={200} />
        </Form.Item>
        <Form.Item
          name="activityTime"
          label="活动时间"
          rules={[{ required: true, message: '请输入活动时间' }]}
          colon={false}
        >
          <DatePicker.RangePicker
            placeholder={['请输入活动开始时间', '请输入活动结束时间']}
            style={{ width: '100%' }}
            showTime
            disabledDate={disabledDate}
          />
        </Form.Item>
        <Form.Item
          name="isHotActivity"
          label="是否热门活动"
          rules={[{ required: true, message: '请选择是否热门活动' }]}
          colon={false}
          initialValue={true}
        >
          <Switch className="action-switch" checkedChildren="是" unCheckedChildren="否" />
        </Form.Item>
        <Form.Item
          name="conditionSet"
          label="参与条件设置"
          rules={[{ required: true, message: '请选择参与条件设置' }]}
          colon={false}
          initialValue={[0]}
        >
          <Checkbox.Group>
            {CONDITION_SET_OPTIONS.map((item) => (
              <Checkbox key={item.value} value={item.value}>
                {item.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Form.Item>
        <Form.Item
          name="isSignIn"
          label="是否需要签到"
          rules={[{ required: true, message: '请选择是否需要签到' }]}
          colon={false}
          initialValue={1}
        >
          <Radio.Group>
            <Radio value={1}>是</Radio>
            <Radio value={0}>否</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="活动图片"
          colon={false}
          name="activityImage"
          extra="上传图片小于5M，不超过5张， 图片格式：png、jpeg、svg"
          rules={[{ required: true, message: '请上传图片' }]}
        >
          <UploadPicture
            maxCount={5}
            maxSize={5 * 1024 * 1024}
            accept="image/jpeg,image/jpg,image/png,image/svg+xml"
            imagePath={imagePath}
          />
        </Form.Item>
        <Form.Item
          name="activityMethod"
          label="活动方式"
          colon={false}
          required={false}
          labelCol={{
            span: 5,
          }}
          wrapperCol={{
            span: 16,
          }}
        >
          {showModal && <RichEditor excludeKeys={['insertTable']} />}
        </Form.Item>

        <Form.Item
          name="activityNotice"
          label="活动须知"
          colon={false}
          required={false}
          labelCol={{
            span: 5,
          }}
          wrapperCol={{
            span: 16,
          }}
        >
          <Input.TextArea placeholder="请输入活动须知" maxLength={1000} showCount rows={4} />
        </Form.Item>

        <div className={styles.title}>报名设置</div>

        <Form.Item
          name="isEnroll"
          label="是否需要报名"
          rules={[{ required: true, message: '请选择是否需要报名' }]}
          colon={false}
          initialValue={true}
        >
          <Switch className="action-switch" checkedChildren="是" unCheckedChildren="否" />
        </Form.Item>

        {isEnroll && (
          <>
            <Form.Item
              name="personLimit"
              label="报名人数上限"
              rules={[{ required: true, message: '请输入报名人数上限' }]}
              colon={false}
            >
              <InputNumber
                placeholder="请输入报名人数上限"
                min={0}
                max={999}
                style={{ width: '100%' }}
              />
            </Form.Item>
            <Form.Item
              name="enrollTime"
              label="报名时间"
              rules={[{ required: true, message: '请输入报名时间' }]}
              colon={false}
            >
              <DatePicker.RangePicker
                placeholder={['请输入报名开始时间', '请输入报名结束时间']}
                style={{ width: '100%' }}
                showTime
                disabledDate={disabledDate}
              />
            </Form.Item>
            <Form.Item
              name="isApprove"
              label="是否需要审批"
              rules={[{ required: true, message: '请选择是否需要审批' }]}
              colon={false}
              initialValue={true}
            >
              <Switch className="action-switch" checkedChildren="是" unCheckedChildren="否" />
            </Form.Item>
          </>
        )}
        {isApprove && (
          <>
            <Form.Item
              name="approvePersonList"
              label="审批人设置"
              rules={[
                {
                  validator: (_, v: any[]) => {
                    if (!v || v.length === 0) {
                      return Promise.reject(new Error('请选择消息接收人'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
              colon={false}
            >
              <PersonSelect projectId={projectId} placeholder="设置" disabled={!projectId} />
            </Form.Item>
            <div className={styles.title}>消息通知</div>
            <Form.Item name="messageNotice" label="短信通知" colon={false}>
              <Switch className="action-switch" checkedChildren="是" unCheckedChildren="否" />
            </Form.Item>

            {/* <Form.Item name="applicationMessage" label="应用消息" colon={false}>
              <Switch className="action-switch" checkedChildren="是" unCheckedChildren="否" />
            </Form.Item> */}
          </>
        )}
      </Form>
    </Modal>
  )
}

export default AddModal
