import { useEffect } from 'react'
import icon from '@/assets/img/webview/overdue.png'
import styles from './overdue.vw.module.less'

const VisitorOverdue: React.FC = () => {
  useEffect(() => {
    document.title = '提醒'
  }, [])
  return (
    <div className={styles.page}>
      <img className={styles.icon} src={icon} alt="" />
      <h3 className={styles.title}>您好，访客邀请链接已过期！</h3>
      <p className={styles.desc}>请您通知被访人重新发起邀请。</p>
    </div>
  )
}
export default VisitorOverdue
