import { Form, Modal, Select, UploadPicture } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
// import { Regs } from '@/utils/check'
import { Input, Row, Col, Cascader, Space } from 'antd'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'
import { MaintenanceStandard } from '@/api/facility'
interface IProps {
  form: FormInstanceType
  visible: boolean
  onClose: () => void
  onFinish: (v: any) => void
  id?: number
  assetTree: AssetClassifyAssetTree[]
  projectOptions: OptionsType[]
  imagePath: string
  num: number
  confirmLoading?: boolean
}
const CreateForm: React.FC<IProps> = ({
  form,
  onFinish,
  onClose,
  visible,
  assetTree,
  projectOptions,
  imagePath,
  num,
  confirmLoading
}) => {
  return (
    <Modal
      footer={num === 3 ? null : undefined}
      open={visible}
      onCancel={onClose}
      onOk={() => form.submit()}
      width={780}
      title={num === 2 ? '编辑保养标准' : num === 1 ? '新增保养标准' : '查看保养标准'}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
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
                disabled={num === 3 || num === 2}
                placeholder="请选择项目"
                options={projectOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="资产品类"
              name="assetClassificationId"
              rules={[{ required: true, message: '请选择资产品类' }]}
            >
              <Cascader
                disabled={num === 3 || num === 2}
                options={assetTree}
                placeholder="请选择资产品类"
                maxTagCount="responsive"
                showCheckedStrategy={Cascader.SHOW_PARENT}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          label="标准详情"
          name="content"
          rules={[
            { required: true, message: '请输入检查标准详情' },
            { max: 1000, message: '不超过1000个字符' },
          ]}
        >
          <Input.TextArea disabled={num === 3} rows={6} maxLength={1000} showCount />
        </Form.Item>
        <Row justify="space-between">
          <Col span={24}>
            <Form.Item label="图片">
              <Space direction="vertical">
                <span>目前支持的文件类型为jpg、png，限制上传5张，图片限制10M</span>
                <Form.Item name="images" noStyle>
                  <UploadPicture
                    maxCount={5}
                    uploadUrl={MaintenanceStandard.imagesUploadUrl}
                    imagePath={imagePath}
                    accept="image/jpeg,image/jpg,image/png"
                  />
                </Form.Item>
              </Space>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default CreateForm
