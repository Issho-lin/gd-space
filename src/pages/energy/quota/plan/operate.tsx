import { useParams } from 'react-router-dom'
import CreateQuotaPlan from './create'
import EditQuotaPLan from './edit'
import { useTranslation } from 'react-i18next'
import { Form } from 'antd'
import QuotaPlanDetail from './detail'

const OperateQuotaPlan: React.FC = () => {
  const { operate } = useParams<{ operate: string }>()
  const { t } = useTranslation('energy')

  const [form] = Form.useForm()

  if (operate === '1') {
    return <CreateQuotaPlan form={form} operateType={1} title={t('quota.plan.create_title')} />
  }

  if (operate === '2') {
    return <EditQuotaPLan form={form} />
  }

  if (operate === '3') {
    return <QuotaPlanDetail />
  }

  return null
}
export default OperateQuotaPlan
