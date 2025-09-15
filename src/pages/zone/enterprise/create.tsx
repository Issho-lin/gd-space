/*
 * @Author: linqibin
 * @Date: 2024-09-29 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-18 11:12:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Regs } from '@/utils/check'
import { Modal, RichEditor, Select } from '@components'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'
import type { FormInstance } from 'antd'
import { Col, Form, Input, Radio, Row } from 'antd'
import { useEffect, useMemo } from 'react'

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  form: FormInstance
  onFinish?: (data: any) => void
  title?: string
  confirmLoading?: boolean
  enterpriseTypeOptions?: OptionsType[]
}

const CreateModal: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  title,
  confirmLoading,
  enterpriseTypeOptions,
}) => {
  const projectList = useProjectStore((state) => state.projectList)

  const projectId = Form.useWatch('projectId', form)
  const areaCode = Form.useWatch('areaCode', form)
  const buildId = Form.useWatch('buildId', form)

  const { useProjectAreaList } = useApi('ProjectArea')
  const { projectAreaOptions, getProjectAreaList } = useProjectAreaList()

  useEffect(() => {
    if (projectId) {
      getProjectAreaList({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const { useFetchFloorTreeApi } = useApi('Common')
  const { buildingTree, buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()

  useEffect(() => {
    if (projectId) {
      fetchFloorTreeOptions({
        projectId,
        areaCode,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaCode, projectId])

  const floorOptions = useMemo(() => {
    const ary: any = []
    const buildValue: any = buildingTree.filter((item: any) => item?.buildingId === buildId)[0]
    if (buildValue?.children) {
      buildValue?.children?.map((item: { floorName: any; floorId: any }) => {
        ary.push({
          label: item.floorName,
          value: item.floorId,
        })
      })
    }
    return ary
  }, [buildingTree, buildId])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title={title}
      centered
      width={800}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 16 }}>
        <Row>
          <Col span={12}>
            <Form.Item
              label="所属项目"
              name="projectId"
              rules={[{ required: true, message: '请选择所属项目' }]}
            >
              <Select
                placeholder="请选择所属项目"
                options={projectList}
                onChange={() => {
                  form.resetFields(['areaCode', 'buildId', 'floorId'])
                }}
              />
            </Form.Item>
            <Form.Item
              label="联系人"
              name="managerName"
              rules={[{ required: true, message: '请输入联系人' }]}
            >
              <Input placeholder="请输入联系人" autoComplete="off" />
            </Form.Item>
            <Form.Item
              label="是否入驻"
              name="joined"
              rules={[{ required: true, message: '请选择是否入驻' }]}
              initialValue={true}
            >
              <Radio.Group>
                <Radio value={true}>是</Radio>
                <Radio value={false}>否</Radio>
              </Radio.Group>
            </Form.Item>
            <Form.Item label="所属区域" name="areaCode">
              <Select
                placeholder="请选择所属区域"
                options={projectAreaOptions}
                onChange={() => {
                  form.resetFields(['buildId', 'floorId'])
                }}
              />
            </Form.Item>
            <Form.Item label="所属楼层" name="floorId">
              <Select placeholder="请选择所属楼层" options={floorOptions} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="企业名称"
              name="enterpriseName"
              rules={[{ required: true, message: '请输入企业名称' }]}
            >
              <Input placeholder="请输入企业名称" maxLength={50} showCount autoComplete="off" />
            </Form.Item>
            <Form.Item
              label="联系电话"
              name="telephone"
              rules={[
                { required: true, message: '请输入联系电话' },
                { pattern: Regs.mobile, message: '手机号码格式不正确' },
              ]}
            >
              <Input placeholder="请输入联系电话" autoComplete="off" />
            </Form.Item>
            <Form.Item
              label="企业类型"
              name="enterpriseType"
              rules={[{ required: true, message: '请选择企业类型' }]}
            >
              <Select placeholder="请选择企业类型" options={enterpriseTypeOptions} />
            </Form.Item>
            <Form.Item label="所属楼栋" name="buildId">
              <Select
                placeholder="请选择所属楼栋"
                options={buildingOptions}
                onChange={() => {
                  form.resetFields(['floorId'])
                }}
              />
            </Form.Item>
            <Form.Item label="详细地址" name="address">
              <Input placeholder="请输入详细地址" autoComplete="off" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label="企业介绍"
              labelCol={{ span: 3 }}
              wrapperCol={{ span: 20 }}
              name="remark"
            >
              <RichEditor />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default CreateModal
