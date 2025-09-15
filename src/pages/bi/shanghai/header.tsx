import Logo from '@/assets/img/ioc/logo_2.png'
import { Icon } from '@components'
import styles from './header.module.less'
import { useLinkRes } from '@hooks'
import cx from 'classnames'

interface HeaderProps {
  className?: string
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  const { onLink } = useLinkRes({ hasBi: false })
  return (
    <div className={cx(styles.header, className)}>
      <img src={Logo} className={styles.logo} />
      <a onClick={() => onLink()} className={styles.to_ibms}>
        <Icon name="IBMSanniu" />
        IBMS平台
      </a>
    </div>
  )
}
export default Header
