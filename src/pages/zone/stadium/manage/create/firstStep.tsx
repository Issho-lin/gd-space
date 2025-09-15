/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-20 16:29:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Regs } from '@/utils/check'
import { RichEditor, Select, UploadPicture } from '@components'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'
import { useUserStore } from '@store/user'
import type { FormInstance } from 'antd'
import { Col, Form, Input, Row } from 'antd'
import { useEffect } from 'react'

interface FirstStepProps {
  form: FormInstance
  onFinish: (values: any) => void
}

const FirstStep: React.FC<FirstStepProps> = ({ form, onFinish }) => {
  const {
    ZoneEnterprise: { useEnterpriseList },
  } = useApi('Zone')
  const { getEnterpriseList, enterpriseList } = useEnterpriseList()

  const projectId = Form.useWatch('projectId', form)

  const [projectList, projectMap] = useProjectStore((state) => [
    state.projectList,
    state.projectMap,
  ])

  useEffect(() => {
    if (projectId) {
      getEnterpriseList({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const onSubmit = (values: any) => {
    const enterprise = enterpriseList?.find((item) => item.value === values.enterpriseId)
    onFinish({
      ...values,
      projectName: projectMap.get(values.projectId),
      enterpriseName: enterprise?.extra.enterpriseName,
      venuePic: values.venuePic?.join(','),
    })
  }

  const imagePath = useUserStore((state) => state.imagePath)

  return (
    <Form
      labelCol={{ span: 6 }}
      wrapperCol={{ span: 16 }}
      style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
      form={form}
      onFinish={onSubmit}
    >
      <Row>
        <Col span={12}>
          <Form.Item
            label="所属项目"
            name="projectId"
            rules={[{ required: true, message: '请选择项目' }]}
          >
            <Select
              options={projectList}
              showSearch
              optionFilterProp="label"
              placeholder="请选择项目"
              onChange={() => {
                form.resetFields(['enterpriseId'])
              }}
            />
          </Form.Item>
          <Form.Item
            label="场馆名称"
            name="venueName"
            required
            rules={[
              {
                validator: (_, v: string) => {
                  if (!v.trim().length) {
                    return Promise.reject(new Error('请输入场馆名称'))
                  }
                  if (v.trim().length !== v.length) {
                    return Promise.reject(new Error('名称前后不能有空格'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Input placeholder="请输入场馆名称" autoComplete="off" maxLength={50} showCount />
          </Form.Item>
          <Form.Item
            label="场馆电话"
            name="venuePhone"
            required
            rules={[
              {
                validator: (_, v: string) => {
                  if (!v) {
                    return Promise.reject(new Error('请输入电话，有多个请使用“|”号分隔'))
                  }
                  const strArr = v.split('|')
                  if (strArr.some((item) => !Regs.phone.test(item) && !Regs.mobile.test(item))) {
                    return Promise.reject(new Error('电话号码格式不正确，请检查'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Input
              placeholder="使用“|”号划分多个电话，如“020-12345678|15812345678”"
              autoComplete="off"
            />
          </Form.Item>
          <Form.Item
            label="联系电话"
            name="linkPhone"
            rules={[
              {
                validator: (_, v: string) => {
                  if (!v) {
                    return Promise.resolve()
                  }
                  const strArr = v.split('|')
                  if (strArr.some((item) => !Regs.phone.test(item) && !Regs.mobile.test(item))) {
                    return Promise.reject(new Error('电话号码格式不正确，请检查'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Input placeholder="请输入联系电话" autoComplete="off" />
          </Form.Item>
          <Form.Item
            label="场馆图片"
            name="venuePic"
            rules={[{ required: true, message: '请上传场馆图片' }]}
            extra="建议上传2m以内大小的图片，格式：png、jpeg、svg"
          >
            <UploadPicture
              maxCount={1}
              imagePath={imagePath}
              maxSize={2 * 1024 * 1024}
              accept="image/jpeg,image/jpg,image/png,image/svg+xml"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="场馆地址"
            name="venueAddress"
            rules={[{ required: true, message: '请输入场馆地址' }]}
          >
            <Input placeholder="请输入场馆地址" autoComplete="off" maxLength={100} showCount />
          </Form.Item>

          <Form.Item label="联系人" name="venueLink">
            <Input placeholder="请输入联系人" autoComplete="off" />
          </Form.Item>
          <Form.Item label="订场须知" name="venueNotice">
            <Input.TextArea rows={6} autoComplete="off" maxLength={500} showCount />
          </Form.Item>
          <Form.Item label="企业经营主体" name="enterpriseId" rules={[{ required: true }]}>
            <Select
              options={enterpriseList}
              placeholder="请选择企业"
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
        </Col>
        <Col span={24}>
          <Form.Item
            label="场馆信息"
            name="venueDesc"
            labelCol={{ span: 3 }}
            wrapperCol={{ span: 20 }}
            rules={[{ required: true, message: '请填写场馆信息' }]}
          >
            <RichEditor />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  )
}
export default FirstStep
