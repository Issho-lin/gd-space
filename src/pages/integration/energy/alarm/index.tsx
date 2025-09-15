/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:24:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-12 15:42:17
 * @Description: 集成系统-能耗分析-告警列表
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import ElevatorAlarm from '../../elevator/alarm'

const ElevatorAlarms: React.FC = () => {
  return (
    <>
      <ElevatorAlarm categoryIds="energy_consu" subCategoryIds="" />
    </>
  )
}
export default ElevatorAlarms
