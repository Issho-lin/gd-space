import styles from './statistic.module.less'

interface IProps {
  data: {
    label: string
    value: string | number
    count: string | number
  }[]
}

const Statistic: React.FC<IProps> = ({ data }) => {
  return (
    <div className={styles.card}>
      {data.map((item, idx) => {
        return (
          // eslint-disable-next-line react/no-array-index-key
          <div className={styles.item} key={idx}>
            <div className={styles.value}>{Number(item.value).toLocaleString()}</div>
            <div className={styles.label}>
              {item.label} （{item.count}笔）
            </div>
          </div>
        )
      })}
    </div>
  )
}
export default Statistic
