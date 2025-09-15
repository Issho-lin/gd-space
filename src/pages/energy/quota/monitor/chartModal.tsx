import type { ResQutoMonitorHour } from '@/api/energy/quota'
import { Modal } from '@components'
import { useTranslation } from 'react-i18next'
import Chart from './chart'
interface IProps {
  data: ResQutoMonitorHour[]
  visible: boolean
  onCancel?: VoidFunction
  unit?: string
}

const ChartModal: React.FC<IProps> = ({ data, visible, onCancel, unit }) => {
  const { t } = useTranslation('energy')

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={1000}
      title={t('quota.monitor.chart_title')}
      footer={null}
    >
      <Chart data={data} unit={unit} />
    </Modal>
  )
}
export default ChartModal
