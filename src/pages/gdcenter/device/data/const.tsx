import styles from './index.module.less'

export const columns = [
  {
    key: '1',
    title: '设备名称',
  },
  {
    key: '2',
    title: '设备编码',
  },
  {
    key: '3',
    title: (
      <span>
        室内温度<i className={styles.unit}>(℃)</i>
      </span>
    ),
  },
  {
    key: '4',
    title: (
      <span>
        温度设定<i className={styles.unit}>(℃)</i>
      </span>
    ),
  },
  {
    key: '5',
    title: '开关控制',
  },
  {
    key: '6',
    title: '键盘锁',
  },
  {
    key: '7',
    title: '模式',
  },
  {
    key: '8',
    title: '风速控制',
  },
  {
    key: '9',
    title: '阀门控制',
  },
  {
    key: '10',
    title: '设备状态',
  },
  {
    key: '11',
    title: '上报时间',
  },
]
