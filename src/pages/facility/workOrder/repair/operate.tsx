import { useParams } from 'react-router-dom'
import AddRepairWorkOrder from './create'
import RepairWorkOrderDetail from './detail'

export default function () {
  const { operate } = useParams<{ operate: string }>()
  if (`${operate}` === '1') {
    return <AddRepairWorkOrder />
  }
  return <RepairWorkOrderDetail />
}
