import type { FormInstanceType } from '@/components/form/type'
import { Modal, Form, UploadPicture } from '@/components'
import { Row, Col, Input, Space, Cascader, Image } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { InspectionStd } from '@/api/facility'
import { useApi } from '@/hooks'
interface IProps {
  visible: boolean
  form: FormInstanceType
  title: string
  projectOptions: OptionsType[]
  onFinish: (values: any) => void
  onCancel?: () => void
  onOk?: () => void
  imagePath?: string
  images?: string[]
  defaultId?: number
  categoryId?: number[]
  confirmLoading?: boolean
}
export const CreateStd: React.FC<IProps> = ({
  visible,
  onCancel,
  onOk,
  title,
  form,
  onFinish,
  projectOptions,
  categoryId,
  imagePath,
  images,
  confirmLoading
}) => {
  const [options, setOptions] = useState<any[]>([])
  const [house, setHouse] = useState({})
  const [project, setProject] = useState({})
  const { useFetchBuildingOptionsApi, useFetchDeviceRoomApi } = useApi('Common')
  const { fetchBuildingOptions } = useFetchBuildingOptionsApi()
  const { fetchDeviceRoomOptions } = useFetchDeviceRoomApi()
  useEffect(() => {
    setOptions(
      projectOptions.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [projectOptions])
  const initLoadData = useCallback(
    async (keys: number[]) => {
      const buildOptions: any[] | undefined = await fetchBuildingOptions({ projectId: keys[0] })
      const houseOptions: any[] | undefined = await fetchDeviceRoomOptions({
        projectId: keys[0],
        buildingId: keys[1],
      })
      const _project = projectOptions.find((item) => item.value === keys[0])
      const _house = houseOptions?.find((item) => item.value === keys[2])
      setHouse(() => ({ categoryId: _house?.value, categoryName: _house?.label }))
      setProject(() => ({ projectName: _project?.label, projectId: _project?.value }))
      setOptions(
        projectOptions.map((item) => ({
          ...item,
          isLeaf: false,
          level: 1,
          children: buildOptions?.map((_item) => ({
            ..._item,
            isLeaf: false,
            level: 2,
            children: houseOptions,
          })),
        })),
      )
    },
    [fetchBuildingOptions, fetchDeviceRoomOptions, projectOptions],
  )
  useEffect(() => {
    console.log({ categoryId })

    if (categoryId?.length) initLoadData(categoryId)
  }, [form, initLoadData, categoryId])
  const onCascader = (_itemValue: any, itemInitial: any) => {
    const _house = itemInitial[itemInitial.length - 1]
    const _project = itemInitial[0]
    setProject(() => ({ projectName: _project.label, projectId: _project.value }))
    setHouse(() => ({ categoryId: _house.value, categoryName: _house.label }))
  }
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchBuildingOptions({
          projectId: targetOption.value,
        })
        console.log(data)
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchDeviceRoomOptions({
          projectId: selectedOptions[selectedOptions.length - 2].value,
          buildingId: targetOption.value,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setOptions((pre) => [...pre])
    },
    [fetchDeviceRoomOptions, fetchBuildingOptions],
  )
  const formFinish = (values: any) => {
    const params = {
      ...values,
      ...house,
      ...project,
      images: JSON.stringify(values.images ?? []),
    }
    onFinish?.(params)
  }
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={onOk}
      width={780}
      title={title}
      footer={title === '查看空间检查标准' ? null : undefined}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={formFinish}
        layoutMode="vertical"
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 24 } }}
        initialValues={{ isOnline: 2 }}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="空间"
              name="categoryId"
              rules={[{ required: true, message: '请选择空间' }]}
            >
              <Cascader
                disabled={title === '查看空间检查标准' || title === '编辑空间检查标准'}
                onChange={onCascader}
                options={options}
                placeholder="请选择空间"
                loadData={loadData}
              />
            </Form.Item>
          </Col>
          <Col span={11} />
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
                disabled={title === '查看空间检查标准'}
                rows={6}
                maxLength={1000}
                showCount
              />
            </Form.Item>
          </Col>
        </Row>
        {title !== '查看空间检查标准' && (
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
        {title === '查看空间检查标准' && (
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
