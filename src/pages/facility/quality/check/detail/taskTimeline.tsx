import type { checkTaskTrajectoryList } from '@/api/facility/quality/check'
import { Timeline } from 'antd'
import TaskTimeLineItem from './taskTimelineItem'
import { useNavigate } from 'react-router-dom'
import { ClockCircleOutlined, CheckCircleFilled } from '@ant-design/icons'
// import { history } from 'umi'
interface IProps {
  list: checkTaskTrajectoryList[]
  imagePath: string
  checkObjectId: number
}
const TaskTimeLine: React.FC<IProps> = ({ list, imagePath, checkObjectId }) => {
  const navigate = useNavigate()
  const repairDetail = (record: checkTaskTrajectoryList) => {
    navigate(
      `/facilities/workOrder/repair/3?projectId=${checkObjectId}&id=${record.repairWorkOrderId}&typeCode=${record.typeCode}&workCode=${record.workCode}`,
    )
  }
  return (
    <Timeline
      items={list?.map((item, idx) => ({
        key: item.id,
        color: !idx ? 'orange' : 'gray',
        dot: !idx ? <ClockCircleOutlined /> : <CheckCircleFilled />,
        children: (
          <TaskTimeLineItem
            item={item}
            isFirst={!idx}
            imagePath={imagePath}
            goRepairDetail={repairDetail}
          />
        ),
      }))}
    />
  )
}
export default TaskTimeLine
