import Applicants from './applicants'
import Actual from './actual'
import { useParams } from 'react-router-dom'

const ActivitySubview: React.FC = () => {
  const { type } = useParams<{ type: string }>()
  if (type === '1') {
    return <Applicants />
  }
  return <Actual />
}
export default ActivitySubview
