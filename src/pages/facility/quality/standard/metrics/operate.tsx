import { useParams } from 'react-router-dom'
import CreateMetrics from './create'
import EditMetrics from './edit'
export default function () {
  const { operate } = useParams<{ operate: string }>()

  if (`${operate}` === '1') {
    return <CreateMetrics />
  }
  if (`${operate}` === '2') {
    return <EditMetrics />
  }
}
