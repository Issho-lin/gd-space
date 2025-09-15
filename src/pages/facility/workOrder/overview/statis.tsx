import styles from './statis.module.less'

interface IProps {
  data?: {
    label: string
    value: number | string
  }[]
}
const StatisCard: React.FC<IProps> = ({ data }) => {
  return (
    <ul className={styles.statis_card}>
      {data?.map((item) => (
        <li key={item.label} className={styles.statis_card_item}>
          <span className={styles.statis_card_item_label}>{item.label}</span>
          <span className={styles.statis_card_item_value}>{item.value}</span>
        </li>
      ))}
    </ul>
  )
}
export default StatisCard
