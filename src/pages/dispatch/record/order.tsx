import styles from './order.module.less'

const OrderIcon: React.FC<{ no: number }> = ({ no }) => {
  return <div className={styles.order}>{no}</div>
}
export default OrderIcon
