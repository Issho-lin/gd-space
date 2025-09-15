import { Calendar, Card, Col, Popover, Row, Space, Switch } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useMemo } from 'react'
import { DATE_TYPE_MAP, MONTH_MAP, TAG_MAP } from './const'
import { LeftCircleOutlined, RightCircleOutlined } from '@ant-design/icons'
import styles from './Calendar.module.less'
import TagSelect from './TagSelect'
import React from 'react'
import type { ResHoliday } from '@/api/energy/holiday'
import { Icon } from '@components'

const MonthCount = new Array(12).fill(0)

interface IProps {
  isEdit?: boolean
  year: number
  onChangeYear: (y: number) => void
  holidayMap?: Map<string, ResHoliday>
  onChange?: (key: string, value: string) => void
  onSync?: (v: boolean) => void
  isSync?: boolean
  disabledSync?: boolean
  syncLoading?: boolean
}

const DefineCalendar: React.FC<IProps> = ({
  isEdit,
  year,
  onChangeYear,
  holidayMap,
  onChange,
  onSync,
  isSync,
  disabledSync,
  syncLoading,
}) => {
  // const [year, setYear] = useState(dayjs().get('y'))

  const onMinus = () => {
    let y = year

    if (y === dayjs().get('y')) {
      return
    }
    y--
    onChangeYear(y)
  }

  const onPlus = () => {
    let y = year

    if (y === dayjs().get('y') + 2) {
      return
    }
    y++
    onChangeYear(y)
  }

  const disableMinus = useMemo(() => {
    return year === dayjs().get('y') || isEdit
  }, [isEdit, year])

  const disablePlus = useMemo(() => {
    return year === dayjs().get('y') + 2 || isEdit
  }, [isEdit, year])

  const getDateType = useCallback(
    (current) => {
      const d = dayjs(current).format('d')
      const dd = dayjs(current).format('DD')
      const date = dayjs(current).format('YYYY-MM-DD')
      const info = holidayMap?.get(date)
      const dateType = info?.dateType ?? (d === '0' || d === '6' ? 1 : 0)
      const tag = dateType === 1 ? 'weekend' : dateType === 2 ? 'holiday' : 'weekday'
      return { tag, date, dd, info }
    },
    [holidayMap],
  )

  const validDate = useCallback((current, m) => {
    return dayjs(current).get('M') === m
  }, [])

  const onChangeTag = useCallback(
    (v: string, date: string) => {
      console.log(v, date)
      onChange?.(date, DATE_TYPE_MAP.get(v) as any)
    },
    [onChange],
  )

  const yearCellRender = useCallback(
    (current, m) => {
      const { tag, date, dd } = getDateType(current)
      return (
        <Row justify="center">
          {validDate(current, m) ? (
            <TagSelect
              locked={!isEdit}
              value={tag}
              date={date}
              onChange={(v) => onChangeTag(v, date)}
            >
              <div className={styles['year-day-cell']}>{dd}</div>
            </TagSelect>
          ) : (
            <div className={styles['year-day-cell']}>{dd}</div>
          )}
        </Row>
      )
    },
    [getDateType, isEdit, onChangeTag, validDate],
  )

  return (
    <Card
      title={
        <Row justify="space-between">
          <Space>
            <Switch
              onChange={onSync}
              value={isSync}
              disabled={disabledSync}
              loading={syncLoading}
            />
            同步中国节假日
            <span style={{ fontSize: 13 }}>
              根据 <i style={{ color: '#ea5532' }}>法定节假日放假安排</i> 自动生成
            </span>
            <Popover
              content={
                <Space direction="vertical">
                  <div>
                    （1）开启同步中国节假日时，将按国家法定节假日进行自动设置，当手动操作后将以手动操作为准
                  </div>
                  <div>
                    （2）如明年数据只有公众没有法定节假日显示，代表当前国家未发布具体安排，如有具体安排将自动同步
                  </div>
                </Space>
              }
            >
              <a>
                <Icon name="help" />
              </a>
            </Popover>
          </Space>
          <Row justify="center" align="middle" className={styles['calender-header']}>
            <LeftCircleOutlined
              onClick={onMinus}
              style={{
                fontSize: 18,
                color: disableMinus ? '#cccccc' : '#98baf3',
                cursor: disableMinus ? 'not-allowed' : 'pointer',
              }}
            />
            <span className={styles.input}>{year}</span>
            <RightCircleOutlined
              onClick={onPlus}
              style={{
                fontSize: 18,
                color: disablePlus ? '#cccccc' : '#98baf3',
                cursor: disablePlus ? 'not-allowed' : 'pointer',
              }}
            />
          </Row>
          <Space>
            {[...TAG_MAP.entries()].map(([key, value]) => (
              <React.Fragment key={key}>{value}</React.Fragment>
            ))}
          </Space>
        </Row>
      }
      style={{ marginTop: 30 }}
      headStyle={{ fontWeight: 'normal' }}
    >
      <Row gutter={6}>
        {MonthCount.map((_item, index) => (
          <Col
            // eslint-disable-next-line react/no-array-index-key
            key={`${year}-${index}`}
            span={8}
            style={{ marginBottom: 6 }}
          >
            <Card>
              <Space direction="vertical">
                <Row justify="space-between">
                  <span>{MONTH_MAP[index]}</span>
                </Row>
                <Calendar
                  mode="month"
                  fullscreen={false}
                  headerRender={() => null}
                  value={dayjs(`${year}-${index + 1}-01`)}
                  disabledDate={(currentDate) => {
                    if (!validDate(currentDate, index)) {
                      return true
                    }
                    return false
                  }}
                  fullCellRender={(date) => yearCellRender(date, index)}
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
