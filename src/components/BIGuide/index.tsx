import { Link } from 'react-router-dom'
import Icon from '../icon'
import styles from './index.module.less'
import { useLinkRes } from '@hooks'
import { useTranslation } from 'react-i18next'
const BIGuide: React.FC = () => {
  const { t } = useTranslation('components')
  const { onLink } = useLinkRes({
    hasBi: false,
  })
  return (
    <div className={styles.button_group}>
      <a onClick={() => onLink()} className={styles.to_ibms}>
        <Icon name="IBMSanniu" />
        {t('$天枢平台$')}
      </a>
      <Link to="/welcome" className={styles.to_welcome}>
        <Icon name="fanhuiyindaoye" />
        {t('$返回引导页$')}
      </Link>
    </div>
  )
}
export default BIGuide
