/*
 * @Author: linqibin
 * @Date: 2022-06-07 14:40:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:26:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './tab.vw.module.less'

type PropsType = {
  data: {
    label: string
    value: React.Key
  }[]
  onChange?: (active: React.Key) => void
  active?: React.Key
}

const Tabs: React.FC<PropsType> = ({ data, onChange, active }) => {
  // const [active, setActive] = useState<React.Key>()
  // useEffect(() => {
  //   if (!data.length) {
  //     return
  //   }
  //   setActive(data[defActive].value)
  // }, [data, defActive])

  // useEffect(() => {
  //   if (active !== undefined) {
  //     onChange?.(active)
  //   }
  // }, [active, onChange])

  return (
    <div className={styles.tabs}>
      {data.map((item) => (
        <span
          key={item.value}
          onClick={() => onChange?.(item.value)}
          className={cx(styles['tabs-item'], { [styles.active]: active === item.value })}
        >
          {item.label}
        </span>
      ))}
    </div>
  )
}
export default Tabs
