import { useParams } from 'react-router-dom'
import AddRepairWorkOrder from '../repair/create'
import RepairWorkOrderDetail from '../repair/detail'
import AlarmWorkOrderDetail from '../alarm/detail'
import EnergyWOrkOrderDetail from '@/pages/energy/diagnose/workOrder/detail'

export default function () {
  const { operate } = useParams<{ operate: string }>()
  if (`${operate}` === '1') {
    return <AddRepairWorkOrder />
  } else if (`${operate}` === '2') {
    return <RepairWorkOrderDetail />
  } else if (`${operate}` === '3') {
    return <AlarmWorkOrderDetail />
  }
  return <EnergyWOrkOrderDetail />
}
