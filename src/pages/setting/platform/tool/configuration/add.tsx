/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 10:51:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal, UploadPicture } from '@components'
import { useApi } from '@hooks'
import { useUserStore } from '@store/user'
import { Form, Input, Select } from 'antd'
import { useEffect, useState } from 'react'

const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
  projectOptions: OptionsType[]
}> = ({ onFinish, form, onOk, onCancel, showModal, id, confirmLoading, projectOptions }) => {
  const { useGroupAPi, useTemplateAPi } = useApi('Tool')
  const { fetchGroupOption, groupOption } = useGroupAPi()
  const { fetchTemplateByProject, templateByProject } = useTemplateAPi()
  const { useConfigurationApi } = useApi('Configuration')
  const { getAllProductSubCategory, productSubCategoryList } = useConfigurationApi()

  const imagePath = useUserStore((state) => state.imagePath)

  useEffect(() => {
    getAllProductSubCategory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const [groupId, setGroupId] = useState()
  const [productCategoryId, setProductCategoryId] = useState()

  const [projectId, setProjectId] = useState()

  useEffect(() => {
    if (!projectId) return
    fetchGroupOption({ projectId: projectId })
  }, [fetchGroupOption, projectId])

  useEffect(() => {
    if (!projectId) return
    fetchTemplateByProject({ projectId: projectId })
  }, [fetchTemplateByProject, projectId])

  //回显
  useEffect(() => {
    if (showModal && !!id) {
      setProjectId(form.getFieldValue('projectId'))
      setProductCategoryId(form.getFieldValue('productCategoryId'))
      setGroupId(form.getFieldValue('groupId'))
    }
  }, [form, id, showModal])

  useEffect(() => {
    if (!showModal) {
      setProjectId(undefined)
      setProductCategoryId(undefined)
      setGroupId(undefined)
    }
  }, [showModal])

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={id ? '编辑组态' : '新增组态'}
      width={700}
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
        onFinish={(v) =>
          onFinish({
            ...v,
            thumb: v.thumb?.[0],
            groupAndProductCategory: undefined,
            groupId: groupId,
            productCategoryId: productCategoryId,
            id,
          })
        }
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name={['name']}
          label={'组态名称'}
          rules={[{ required: true, message: '请输入组态名称' }]}
          colon={false}
        >
          <Input placeholder="请输入组态名称" maxLength={50} showCount />
        </Form.Item>

        <Form.Item
          name="projectId"
          label="所属项目"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select
            placeholder="请选择项目"
            options={projectOptions}
            showSearch
            optionFilterProp="label"
            disabled={!!id}
            value={projectId}
            onChange={(v) => {
              setProjectId(v)
              form.resetFields(['templateId'])
            }}
          />
        </Form.Item>

        <Form.Item
          name={['templateId']}
          label={'数据模板'}
          rules={[{ required: true, message: '请选择数据模板' }]}
          colon={false}
        >
          <Select options={templateByProject} placeholder="请选择数据模板" allowClear />
        </Form.Item>

        <Form.Item
          name={['thumb']}
          label="上传图片"
          extra="请上传 大小不超过 5MB 格式为 png/jpg/jpeg/webp 的文件"
          rules={[{ required: true, message: '请上传图片' }]}
        >
          <UploadPicture
            maxCount={1}
            uploadUrl={'/platform/ibms/mediaInfoManage/upload'}
            accept="image/jpeg,image/jpg,image/png,image/webp"
            imagePath={imagePath}
          />
        </Form.Item>

        <Form.Item
          label="组态类型"
          name="groupAndProductCategory"
          rules={[{ required: false, message: '请选择组态类型' }]}
        >
          <div style={{ width: '100%', display: 'inline-block' }}>
            <Select
              options={groupOption}
              placeholder="请选择类别"
              allowClear
              style={{ width: '49%' }}
              value={groupId}
              onChange={(v) => setGroupId(v)}
            />
            <Select
              options={productSubCategoryList?.map((item) => {
                return {
                  value: item.categoryId,
                  label: item.categoryName,
                }
              })}
              placeholder="请选择产品类型"
              allowClear
              style={{ width: '49%', marginLeft: '2%' }}
              value={productCategoryId}
              onChange={(v) => setProductCategoryId(v)}
            />
          </div>
        </Form.Item>

        <Form.Item label="备注" name="remark">
          <Input.TextArea rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddModel
