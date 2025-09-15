import type { CalendarProps } from 'antd'
import { Calendar, Card, Col, Radio, Row, Space } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { useCallback, useMemo, useState } from 'react'
import { CALENDAR_VIEW_MODE_OPTIONS, MONTH_MAP } from '../quota/plan/const'
import { LeftCircleOutlined, RightCircleOutlined } from '@ant-design/icons'
import styles from './Calendar.module.less'
import { useTranslation } from 'react-i18next'
import { useResize } from '@hooks'
import Legend from '../quota/monitor/legend'

const MonthCount = new Array(12).fill(0)

const DefineCalendar: React.FC = () => {
  const { t } = useTranslation('energy')

  const [viewMode, setViewMode] = useState('month')

  const [year, setYear] = useState(dayjs().get('y'))
  const [month, setMonth] = useState(dayjs().get('M') + 1)

  const onMinus = () => {
    let y = year,
      m = month

    if (viewMode === 'month' && y === dayjs().get('y') && m === dayjs().get('M') + 1) {
      return
    }

    if (viewMode === 'year' && y === dayjs().get('y')) {
      return
    }

    if (viewMode === 'year') {
      y--
    } else if (m === 1) {
      y--
      m = 12
    } else {
      m--
    }
    setYear(y)
    setMonth(m)
  }

  const onPlus = () => {
    let y = year,
      m = month
    if (viewMode === 'month' && y === dayjs().get('y') + 10 && m === 12) {
      return
    }
    if (viewMode === 'year' && y === dayjs().get('y') + 10) {
      return
    }
    if (viewMode === 'year') {
      y++
    } else if (m === 12) {
      y++
      m = 1
    } else {
      m++
    }
    setYear(y)
    setMonth(m)
  }

  const disableMinus = useMemo(() => {
    return (
      (viewMode === 'month' && year === dayjs().get('y') && month === dayjs().get('M') + 1) ||
      (viewMode === 'year' && year === dayjs().get('y'))
    )
  }, [month, viewMode, year])

  const disablePlus = useMemo(() => {
    return (
      (viewMode === 'month' && year === dayjs().get('y') + 10 && month === 12) ||
      (viewMode === 'year' && year === dayjs().get('y') + 10)
    )
  }, [month, viewMode, year])

  const monthCellRender: CalendarProps<Dayjs>['cellRender'] = useCallback((current) => {
    return (
      <div className={styles['month-day-cell']}>
        <Row justify="space-between" align="middle">
          {dayjs(current).format('DD')}
        </Row>
      </div>
    )
  }, [])

  const yearCellRender: CalendarProps<Dayjs>['cellRender'] = useCallback((current) => {
    return (
      <Row justify="center">
        <div className={styles['year-day-cell']}>{dayjs(current).format('DD')}</div>
      </Row>
    )
  }, [])

  const [innerWidth] = useResize()

  const legendData = useMemo(() => {
    return [
      { color: '#16af16', text: t('approval.confine_to'), type: 'rect' },
      { color: '#ffa407', text: t('approval.exceed'), type: 'rect' },
      { color: '#ff3338', text: `${t('approval.exceed_percent')}30%`, type: 'rect' },
    ]
  }, [t])
  return (
    <Card
      title={
        <Row justify="space-between">
          <Radio.Group
            options={CALENDAR_VIEW_MODE_OPTIONS}
            optionType="button"
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
          />
          <Row justify="center" align="middle" className={styles['calender-header']}>
            <LeftCircleOutlined
              onClick={onMinus}
              style={{
                fontSize: 18,
                color: disableMinus ? '#cccccc' : '#98baf3',
                cursor: disableMinus ? 'not-allowed' : 'pointer',
              }}
            />
            <span className={styles.input}>
              {viewMode === 'month' ? `${year}-${String(month).padStart(2, '0')}` : year}
            </span>
            <RightCircleOutlined
              onClick={onPlus}
              style={{
                fontSize: 18,
                color: disablePlus ? '#cccccc' : '#98baf3',
                cursor: disablePlus ? 'not-allowed' : 'pointer',
              }}
            />
          </Row>
          <Legend data={legendData} />
        </Row>
      }
      style={{ marginTop: 30 }}
      headStyle={{ fontWeight: 'normal' }}
    >
      <Row style={{ display: viewMode === 'month' ? 'flex' : 'none' }}>
        <Calendar
          mode="month"
          className="month-calendar"
          headerRender={() => null}
          value={dayjs(`${year}-${month}-01`)}
          disabledDate={(currentDate) => {
            if (dayjs(currentDate).get('M') !== month - 1) {
              return true
            }
            return false
          }}
          fullCellRender={monthCellRender}
        />
      </Row>
      <Row gutter={6} style={{ display: viewMode === 'year' ? 'flex' : 'none' }}>
        {MonthCount.map((_item, index) => (
          <Col
            // eslint-disable-next-line react/no-array-index-key
            key={`${year}-${index}`}
            span={innerWidth > 1280 ? 8 : 12}
            style={{ marginBottom: 6 }}
          >
            <Card>
              <Space direction="vertical">
                <Row justify="space-between">
                  <span>{MONTH_MAP[index]}</span>
                  <span>260.7 kW·h</span>
                </Row>
                <Calendar
                  mode="month"
                  fullscreen={false}
                  headerRender={() => null}
                  value={dayjs(`${year}-${index + 1}-01`)}
                  disabledDate={(currentDate) => {
                    if (dayjs(currentDate).get('M') !== index) {
                      return true
                    }
                    return false
                  }}
                  fullCellRender={yearCellRender}
                />
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </Card>
  )
}
export default DefineCalendar
