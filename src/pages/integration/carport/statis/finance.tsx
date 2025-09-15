/*
 * @Author: linqibin
 * @Date: 2022-03-22 14:45:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-16 11:03:34
 * @Description: 智慧车行-停车概览（新版）- 财务收入数据统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './finance.module.less'

type PropsType = {
  data: {
    payTotal?: string
    tempPay?: string
    monthCardPay?: string
  }
}

const ParkFinanceStatis: React.FC<PropsType> = ({ data }) => {
  return (
    <div className={styles['finance-statis']}>
      <div className={styles['finance-statis-in']}>
        <div className={styles.total}>{data.payTotal || 0}</div>
      </div>
    </div>
  )
}
export default ParkFinanceStatis
