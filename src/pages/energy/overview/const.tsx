import { Icon } from '@components'
import { Row, Space } from 'antd'
import styles from './cards.module.less'
import { generateMapToOptions } from '@/utils/tool'

export const Contrast: React.FC<{ yoy?: string; mom?: string }> = ({ yoy, mom }) => {
  return (
    <Row justify="space-between" style={{ width: '100%' }}>
      <Space>
        <span className={styles.label}>同比</span>
        {/* @ts-ignore */}
        <Space size="4">
          {yoy && +yoy !== 0 && (
            <Icon name={+yoy > 0 ? 'rising' : 'falling'} color={+yoy > 0 ? '#ff4f51' : '#52c41a'} />
          )}
          <i
            className={styles.value}
            style={{ color: !yoy || +yoy === 0 ? '' : +yoy > 0 ? '#ff4f51' : '#52c41a' }}
          >
            {yoy ? `${Math.abs(+yoy)}%` : '--'}
          </i>
        </Space>
      </Space>
      <Space>
        <span className={styles.label}>环比</span>
        {/* @ts-ignore */}
        <Space size="4">
          {mom && +mom !== 0 && (
            <Icon name={+mom > 0 ? 'rising' : 'falling'} color={+mom > 0 ? '#ff4f51' : '#52c41a'} />
          )}
          <i
            className={styles.value}
            style={{ color: !mom || +mom === 0 ? '' : +mom > 0 ? '#ff4f51' : '#52c41a' }}
          >
            {mom ? `${Math.abs(+mom)}%` : '--'}
          </i>
        </Space>
      </Space>
    </Row>
  )
}

export const columns1 = [
  { key: 'subItemName', title: '分项名称' },
  { key: 'subItemTypeName', title: '分项类型' },
  { key: 'childSubItemName', title: '损耗层级' },
  { key: 'lossRate', title: '损耗比例' },
  { key: 'lossValue', title: '损耗量' },
]

export const columns2 = [
  { key: 'subItemName', title: '分项名称' },
  { key: '2', title: '用能量' },
  { key: 'subItemTypeName', title: '分项类型' },
  { key: '5', title: '备注' },
]

export const columns3 = [
  { key: 'key', title: '序号', width: 20 },
  { key: 'levelName', title: '异常等级' },
  { key: 'content', title: '异常内容', ellipsis: true },
  { key: 'workOrderProcessor', title: '处理人', ellipsis: true },
]

export const DAY_TYPE_MAP = new Map([
  ['weekday', '工作日'],
  ['weekend', '周末'],
  ['holiday', '节假日'],
])

export const CALENDAR_CELL_COLOR = new Map([
  [0, '#56CF8A'],
  [1, '#F9BE40'],
  [2, '#F87F62'],
])

export const calendarLegend = [
  { color: '#56CF8A', text: '正常范围', type: 'rect' },
  { color: '#F9BE40', text: '定额偏差', type: 'rect' },
  { color: '#F87F62', text: '严重偏差', type: 'rect' },
]

export const nodes = [
  {
    name: '电网',
    itemStyle: {
      color: '#5AAEF4',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '光伏',
    itemStyle: {
      color: '#5B6E96',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '燃气',
    itemStyle: {
      color: '#FFE88E',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '电',
    itemStyle: {
      color: '#61D9AC',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '照明',
    itemStyle: {
      color: '#A8E0FB',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '电梯',
    itemStyle: {
      color: '#ffdc4c',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: 'OA设备',
    itemStyle: {
      color: '#fc9850',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '电脑及实验设备',
    itemStyle: {
      color: '#e55a55',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '其他设备',
    itemStyle: {
      color: '#6d62e4',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '高效机房',
    itemStyle: {
      color: '#6c9ae7',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '自然冷源',
    itemStyle: {
      color: '#4a6fe2',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '分布式风冷',
    itemStyle: {
      color: '#22c2da',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '空调冷',
    itemStyle: {
      color: '#fc6e6c',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '热水',
    itemStyle: {
      color: '#f4ec59',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '空调热',
    itemStyle: {
      color: '#ffb64d',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '办公',
    itemStyle: {
      color: '#5aaef4',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '酒店',
    itemStyle: {
      color: '#61d9ac',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '商业',
    itemStyle: {
      color: '#5b6e96',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
  {
    name: '运动',
    itemStyle: {
      color: '#a8e0fb',
    },
    label: {
      position: 'right',
      textStyle: {
        fontSize: 18,
        fontWeight: 800,
        color: '#666666',
      },
    },
  },
]
export const links = [
  {
    source: '电网',
    target: '电',
    value: 50,
  },
  // {
  //   source: '光伏',
  //   target: '电',
  //   value: 1.5,
  // },
  {
    source: '燃气',
    target: '空调热',
    value: 3,
  },
  {
    source: '电',
    target: '照明',
    value: 10,
  },
  {
    source: '电',
    target: '电梯',
    value: 5,
  },
  {
    source: '电',
    target: 'OA设备',
    value: 5,
  },
  {
    source: '电',
    target: '电脑及实验设备',
    value: 5,
  },
  {
    source: '电',
    target: '高效机房',
    value: 5,
  },
  {
    source: '电',
    target: '分布式风冷',
    value: 2,
  },
  {
    source: '燃气',
    target: '热水',
    value: 2,
  },
  {
    source: '高效机房',
    target: '空调冷',
    value: 10,
  },
  {
    source: '空调冷',
    target: '热水',
    value: 2,
  },
  {
    source: '分布式风冷',
    target: '空调冷',
    value: 5,
  },
  {
    source: '分布式风冷',
    target: '空调热',
    value: 2,
  },
  {
    source: '照明',
    target: '办公',
    value: 2,
  },
  {
    source: '电梯',
    target: '办公',
    value: 2,
  },
  {
    source: 'OA设备',
    target: '办公',
    value: 2,
  },
  {
    source: '电脑及实验设备',
    target: '办公',
    value: 2,
  },
  {
    source: '电',
    target: '其他设备',
    value: 2,
  },
  {
    source: '其他设备',
    target: '办公',
    value: 2,
  },
  {
    source: '电',
    target: '自然冷源',
    value: 0,
  },
  {
    source: '自然冷源',
    target: '空调冷',
    value: 2,
  },
  {
    source: '热水',
    target: '办公',
    value: 2,
  },
  {
    source: '热水',
    target: '酒店',
    value: 2,
  },
  {
    source: '热水',
    target: '商业',
    value: 2,
  },
  {
    source: '热水',
    target: '运动',
    value: 2,
  },
  {
    source: '空调冷',
    target: '热水',
    value: 2,
  },
  {
    source: '空调冷',
    target: '办公',
    value: 2,
  },
  {
    source: '空调冷',
    target: '酒店',
    value: 2,
  },
  {
    source: '空调冷',
    target: '商业',
    value: 2,
  },
  {
    source: '空调冷',
    target: '运动',
    value: 2,
  },

  {
    source: '空调热',
    target: '办公',
    value: 2,
  },
  {
    source: '空调热',
    target: '酒店',
    value: 2,
  },
  {
    source: '空调热',
    target: '商业',
    value: 2,
  },
  {
    source: '空调热',
    target: '运动',
    value: 2,
  },
]

export const DATE_TYPE_MAP = new Map([
  ['day', '按天'],
  ['month', '按月'],
  ['year', '按年'],
])

export const DATE_TYPE_OPTIONS = generateMapToOptions(DATE_TYPE_MAP)
