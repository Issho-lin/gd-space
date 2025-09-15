/*
 * @Author: linqibin
 * @Date: 2022-03-10 10:15:35
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-11 09:03:32
 * @Description: 商户管理-h5
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import LicensePlate from './plate'
import styles from './index.vw.module.less'
import { useCallback } from 'react'

const MerchantH5: React.FC = () => {
  const handleSubmit = useCallback((s) => {
    console.log(s)
  }, [])
  return (
    <div className={styles['merchant-h5']}>
      <h3 className={styles.title}>商户名称</h3>
      <LicensePlate onSubmit={handleSubmit} />
    </div>
  )
}
export default MerchantH5
