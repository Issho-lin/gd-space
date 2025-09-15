import { SubTitle, Descriptions as Desc } from '@/components'
import { Image, Space } from 'antd'
import { QUALITY_CHECK_CHECKRANGE_MAP } from '../const'
interface IProps {
  defaultValues?: any
}
const DescriptionCard: React.FC<IProps> = ({ defaultValues }) => {
  return (
    <>
      <SubTitle style={{ fontSize: 15 }}>任务信息</SubTitle>
      <Desc style={{ margin: '20px auto 40px' }}>
        <Desc.Item label="任务编码" span={12}>
          {defaultValues?.taskCode}
        </Desc.Item>
        <Desc.Item label="指标名称" span={12}>
          {defaultValues?.targetName}
        </Desc.Item>
        <Desc.Item label="专业类别" span={12}>
          {defaultValues?.checkProfessionCategoryName}
        </Desc.Item>
        <Desc.Item label="所属计划" span={12}>
          {defaultValues?.planName}
        </Desc.Item>
        <Desc.Item label="核查对象" span={12}>
          {defaultValues?.checkObjectName}
        </Desc.Item>
        <Desc.Item label="检查范围" span={12}>
          {defaultValues?.checkRange && QUALITY_CHECK_CHECKRANGE_MAP.get(defaultValues?.checkRange)}
        </Desc.Item>
        <Desc.Item label="指标分值" span={12}>
          {defaultValues?.targetScore}
        </Desc.Item>
        <Desc.Item label="任务起止时间" span={12}>
          {defaultValues?.taskStartEndDate}
        </Desc.Item>
        <Desc.Item label="合格审查人" span={12}>
          {defaultValues?.qualifiedUserName}
        </Desc.Item>
        <Desc.Item label="关闭审查人" span={12}>
          {defaultValues?.closeUserName}
        </Desc.Item>
      </Desc>
      <SubTitle style={{ fontSize: 15 }}>指示描述</SubTitle>
      <Desc style={{ margin: '20px auto 40px' }}>
        <Desc.Item label="描述" span={24}>
          {defaultValues?.targetRequire}
        </Desc.Item>
        <Desc.Item label="检查方法" span={24}>
          {defaultValues?.checkMethod}
        </Desc.Item>
      </Desc>
      <SubTitle style={{ fontSize: 15 }}>图片</SubTitle>
      <Space style={{ margin: '20px auto 40px' }}>
        {defaultValues?.targetImg
          ? JSON.parse(defaultValues?.targetImg).map((src: string) => (
              <Image key={src} width={100} height={100} src={defaultValues?.imagePath + src} />
            ))
          : null}
      </Space>
    </>
  )
}
export default DescriptionCard
