import { SubTitle, Descriptions } from '@/components'
interface IProps {
  defaultValues?: any
}
const Plan: React.FC<IProps> = ({ defaultValues }) => {
  return (
    <>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>计划信息</SubTitle>
      <Descriptions>
        <Descriptions.Item span={8} label="计划名称">
          {defaultValues?.planName}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="描述">
          {defaultValues?.remark}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="核查范围">
          {defaultValues?.checkRangeName}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="是否计分">
          {defaultValues?.isScoring ? '是' : '否'}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="核查对象">
          {defaultValues?.checkObjectsName}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="起止时间">
          {defaultValues?.periodDate}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="核查人">
          {defaultValues?.checkedByEmployeesName}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="完成审阅人">
          {defaultValues?.qualifiedReviewersName}
        </Descriptions.Item>
        <Descriptions.Item span={8} label="关闭审阅人">
          {defaultValues?.closeReviewersName}
        </Descriptions.Item>
      </Descriptions>
    </>
  )
}
export default Plan
