import type { FormInstanceType } from '@/components/form/type'
import { Modal, Form, Select, UploadPicture } from '@/components'
import { Cascader, Row, Col, Input, Space, Image } from 'antd'
import type { AssetClassify } from '@/api/facility'
import { InspectionStd } from '@/api/facility'
import { useMemo } from 'react'
export type AssetTree = {
  value: number
  label: string
  code: string
  disabled: boolean
  children: AssetTree[]
}
function _generateOptions(data: AssetClassify.ResAssetClassifyTree[]): AssetTree[] {
  return data.map((item) => ({
    value: item.id,
    label: item.label,
    code: item.code,
    disabled: item.hasChild ? false : item.assetTag !== 2,
    children: item.hasChild && Array.isArray(item.children) ? _generateOptions(item.children) : [],
  }))
}
interface IProps {
  visible: boolean
  form: FormInstanceType
  title: string
  assetClassifyTree: AssetClassify.ResAssetClassifyTree[]
  projectOptions: OptionsType[]
  onFinish: (values: any) => void
  onCancel?: () => void
  onOk?: () => void
  imagePath?: string
  images?: string[]
  confirmLoading?: boolean
}
const searchCategoryName = (idArr: number[], assetClassifyTree: AssetTree[]): string => {
  let tree: AssetTree[] | undefined = assetClassifyTree
  let name = ''
  for (let idx = 0; idx < idArr.length; idx++) {
    const id = idArr[idx]
    const target: any = tree?.find((item) => item.value === id)
    tree = target?.children
    name = target.label
  }
  return name
}
export const CreateStd: React.FC<IProps> = ({
  visible,
  onCancel,
  onOk,
  title,
  form,
  onFinish,
  assetClassifyTree,
  projectOptions,
  imagePath,
  images,
  confirmLoading
}) => {
  const assetTree = useMemo(() => {
    return _generateOptions(assetClassifyTree)
  }, [assetClassifyTree])
  const formFinish = (values: any) => {
    const categoryId = form.getFieldValue('categoryId')
    const categoryName = searchCategoryName(categoryId, assetTree)
    const params = { ...values, categoryName, images: JSON.stringify(values.images ?? []) }
    onFinish?.(params)
  }
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={onOk}
      width={780}
      title={title}
      footer={title === '查看设备检查标准' ? null : undefined}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={formFinish}
        layoutMode="vertical"
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 24 } }}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="项目"
              name="projectId"
              rules={[{ required: true, message: '请选择项目' }]}
            >
              <Select
                disabled={title === '查看设备检查标准' || title === '编辑设备检查标准'}
                placeholder="请选择项目"
                options={projectOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="资产品类"
              name="categoryId"
              rules={[{ required: true, message: '请选择资产品类' }]}
            >
              <Cascader
                disabled={title === '查看设备检查标准' || title === '编辑设备检查标准'}
                options={assetTree}
                placeholder="请选择资产品类"
                maxTagCount="responsive"
                showCheckedStrategy={Cascader.SHOW_PARENT}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={24}>
            <Form.Item
              label="标准详情"
              name="stdDetail"
              rules={[
                { required: true, message: '请输入检查标准详情' },
                { max: 1000, message: '不超过1000个字符' },
              ]}
            >
              <Input.TextArea
                disabled={title === '查看设备检查标准'}
                rows={6}
                maxLength={1000}
                showCount
              />
            </Form.Item>
          </Col>
        </Row>
        {title !== '查看设备检查标准' && (
          <Row justify="space-between">
            <Col span={24}>
              <Form.Item label="图片">
                <Space direction="vertical">
                  <span>目前支持的文件类型为jpg、png，限制上传5张，图片限制10M</span>
                  <Form.Item name="images" noStyle>
                    <UploadPicture
                      maxCount={5}
                      uploadUrl={InspectionStd.imagesUploadUrl}
                      imagePath={imagePath}
                      accept="image/jpeg,image/jpg,image/png"
                    />
                  </Form.Item>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        )}
        {title === '查看设备检查标准' && (
          <Row justify="space-between">
            <Col span={24}>
              <Form.Item label="图片" name="images">
                <Image.PreviewGroup>
                  {images?.map((item: string) => (
                    <Image
                      key={item}
                      width={105}
                      height={75}
                      style={{ borderRadius: '8px' }}
                      src={item}
                    />
                  ))}
                </Image.PreviewGroup>
              </Form.Item>
            </Col>
          </Row>
        )}
      </Form>
    </Modal>
  )
}
export default CreateStd
