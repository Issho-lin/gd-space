import type { InspectionType } from '@/api/facility'
import { Drawer } from '@/components'
import { Descriptions } from 'antd'
import { useMemo } from 'react'
import RenderTag from './renderTag'
interface IProps {
  visible: boolean
  onClose: () => void
  detailData?: InspectionType.ResHandlerPagesList
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  const dispatcher = useMemo(() => {
    let employee: any = []
    let role: any = []
    if (!detailData?.dispatcherPostsName && !detailData?.dispatchersName) return []
    if (detailData?.dispatcherPostsName)
      role = detailData?.dispatcherPostsName
        ?.split(',')
        .map((item) => ({ type: 'role', name: item }))
    if (detailData?.dispatchersName)
      employee = detailData?.dispatchersName
        ?.split(',')
        .map((item) => ({ type: 'employee', name: item }))
    return [...employee, ...role]
  }, [detailData])
  const processed = useMemo(() => {
    let employee: any = []
    let role: any = []
    if (!detailData?.processedPostsName && !detailData?.processedsName) return []
    if (detailData?.processedPostsName)
      role = detailData?.processedPostsName
        ?.split(',')
        .map((item) => ({ type: 'role', name: item }))
    if (detailData?.processedsName)
      employee = detailData?.processedsName
        ?.split(',')
        .map((item) => ({ type: 'employee', name: item }))
    return [...employee, ...role]
  }, [detailData])
  const close = useMemo(() => {
    let employee: any = []
    let role: any = []
    if (!detailData?.closeReviewPostsName && !detailData?.closeReviewersName) return []
    if (detailData?.closeReviewPostsName)
      role = detailData?.closeReviewPostsName
        ?.split(',')
        .map((item) => ({ type: 'role', name: item }))
    if (detailData?.closeReviewersName)
      employee = detailData?.closeReviewersName
        ?.split(',')
        .map((item) => ({ type: 'employee', name: item }))
    return [...employee, ...role]
  }, [detailData])
  return (
    <Drawer title="详情" visible={visible} onClose={onClose} width={960}>
      <Descriptions title="流程处理人信息" bordered column={1} size="small" layout={'vertical'}>
        <Descriptions.Item label="公共巡检池-派单人权限">{RenderTag(dispatcher)}</Descriptions.Item>
        <Descriptions.Item label="公共巡检池-处理人权限">{RenderTag(processed)}</Descriptions.Item>
        <Descriptions.Item label="关闭审核人">{RenderTag(close)}</Descriptions.Item>
      </Descriptions>
    </Drawer>
  )
}
export default Detail
