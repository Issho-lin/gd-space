import { useTranslation } from 'react-i18next'
/*
 * @Author: linqibin
 * @Date: 2022-01-13 14:26:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 14:19:49
 * @Description: 表格启用/禁用状态
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
const TdStatusSpan: React.FC<{
  status: number
}> = ({ status }) => {
  const { t } = useTranslation('components')
  if (status === 1) {
    return (
      <span
        style={{
          color: '#52c41a',
        }}
      >
        {t('$已启用$')}
      </span>
    )
  }
  return (
    <span
      style={{
        color: '#FB3232',
      }}
    >
      {t('$已禁用$')}
    </span>
  )
}
export default TdStatusSpan
