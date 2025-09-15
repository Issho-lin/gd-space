/*
 * @Author: linqibin
 * @Date: 2024-04-30 10:14:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-13 14:04:16
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Descriptions } from '@components'
import { planInfoColumns } from './const'
import Title from './title'
import { useTranslation } from 'react-i18next'
import DefineCalendar from './Calendar'
import type { ReqAddQuotaPlan } from '@/api/energy/quota'
import { Card } from 'antd'
import styles from './create.module.less'

interface IProps {
  data: any
  calendarList: ReqAddQuotaPlan['energyQuotaCalendarList']
  onChangeCalendarList: (data: ReqAddQuotaPlan['energyQuotaCalendarList']) => void
}

const SecondStep: React.FC<IProps> = ({ data, calendarList, onChangeCalendarList }) => {
  const { t } = useTranslation('energy')

  return (
    <div style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}>
      <Descriptions>
        {planInfoColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.label} span={8}>
            {data?.[item.key]} {item.key === 'totalEnergy' ? data?.unit : ''}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <Title name={t('quota.plan.calendar')} />
      {!!data && (
        <DefineCalendar
          value={calendarList}
          onChange={onChangeCalendarList}
          startDate={data.planStartDate}
          endDate={data.planEndDate}
          unit={data.unit}
        />
      )}
      <Card style={{ marginTop: 30 }}>
        <div className={styles.desc}>
          <div className={styles.title}>编辑预算：</div>
          <div>
            系统按照时间或日类型将能耗自动拆分到每天，点击能耗定额值可编辑额度，核增/核减的差额可以自动或手动分摊到其他日期。
          </div>
        </div>
        <div className={styles.desc}>
          <div className={styles.title}>能耗定额日历预览：</div>
          <div>可以以天或月的维度预览每天和每月的能耗定额配置。</div>
        </div>
      </Card>
    </div>
  )
}
export default SecondStep
