import { Icon } from '@/components'
import { arrayMoveImmutable } from '@/utils/array'
import { isJSON, getUUID } from '@/utils/tool'
import { Button, Checkbox, Dropdown, Input, Menu } from 'antd'
import { useEffect, useState } from 'react'
import type { SortEnd } from 'react-sortable-hoc'
import { SortableContainer, SortableElement } from 'react-sortable-hoc'
import cx from 'classnames'
import styles from './rule.module.less'
import { Regs } from '@/utils/check'

interface IBoxProps {
  children: React.ReactNode
  type: string
  value: any
}

const Box = SortableElement<IBoxProps>(({ children, type, value }: IBoxProps) => {
  return (
    <div
      className={cx(styles.box, {
        [styles.error]: !value || (type === 'final' && !Regs.enNum.test(value)),
      })}
    >
      <span>{children}</span>
      {type !== 'joint' && (
        <span style={{ paddingRight: 10 }}>
          <Icon name="dragable" color="#d9d9d9" />
        </span>
      )}
      {type === 'final' && !!value && !Regs.enNum.test(value) && (
        <span className={styles['error-tip']}>仅支持英文和数字</span>
      )}
      {type === 'final' && !value && <span className={styles['error-tip']}>常量不能为空</span>}
      {type === 'serial' && !value && <span className={styles['error-tip']}>流水号不能为空</span>}
    </div>
  )
})

interface IListProps {
  list: {
    type: string
    value: any
    id: string
  }[]
  onDelete?: (idx: number) => void
  onChange?: (value: any, idx: number) => void
}

const List = SortableContainer<IListProps>(({ list, onDelete, onChange }: IListProps) => {
  return (
    <div className={styles['rule-items']}>
      {list.map((item, index) => {
        return (
          // eslint-disable-next-line react/no-array-index-key
          <Box key={index} index={index} type={item.type} value={item.value}>
            {item.type === 'serial' ? (
              <Input
                placeholder="数字"
                bordered={false}
                style={{ width: 120 }}
                suffix="位流水号"
                value={item.value}
                maxLength={2}
                onChange={(e) => onChange?.(e.target.value, index)}
                onBlur={(e) => {
                  if (isNaN(+e.target.value)) {
                    onChange?.(1, index)
                  } else if (+e.target.value <= 0) {
                    onChange?.(1, index)
                  } else if (+e.target.value > 10) {
                    onChange?.(10, index)
                  } else {
                    onChange?.(+e.target.value, index)
                  }
                }}
              />
            ) : item.type === 'time' ? (
              <Checkbox.Group
                value={item.value?.split('-')}
                onChange={(value) => onChange?.(value.join('-'), index)}
              >
                <Checkbox value="Y" disabled>
                  年
                </Checkbox>
                <Checkbox value="M" disabled>
                  月
                </Checkbox>
                <Checkbox value="D">日</Checkbox>
              </Checkbox.Group>
            ) : item.type === 'joint' ? (
              <span className={styles.connector}>{item.value}</span>
            ) : (
              <Input
                placeholder="输入常量"
                bordered={false}
                style={{ width: 80 }}
                value={item.value}
                maxLength={5}
                onChange={(e) => onChange?.(e.target.value, index)}
              />
            )}
            {item.type !== 'serial' && (
              <Icon
                name="close-circle-fill"
                color="#c0c4cc"
                className={styles['close-icon']}
                onClick={() => onDelete?.(index)}
              />
            )}
          </Box>
        )
      })}
    </div>
  )
})

interface IP {
  value?: string
  onChange?: (value: string) => void
  className?: string
}

const CodeRule: React.FC<IP> = ({ value, onChange, className }) => {
  const [data, setData] = useState<IListProps['list']>([
    {
      type: 'serial',
      value: '',
      id: getUUID(),
    },
  ])

  const changeData = (newData: typeof data) => {
    onChange?.(
      JSON.stringify(
        newData.map((item) => ({
          [item.type]: item.value,
        })),
      ),
    )
  }

  const onAdd = (type: string) => {
    let id = getUUID()
    // eslint-disable-next-line @typescript-eslint/no-loop-func
    while (data.find((item) => item.id === id)) {
      id = getUUID()
    }
    const newData = [
      ...data,
      { type, value: type === 'joint' ? '-' : type === 'time' ? 'Y-M' : '', id },
    ]
    setData(newData)
    changeData(newData)
  }

  const onSortEnd = ({ oldIndex, newIndex }: SortEnd) => {
    const newData = arrayMoveImmutable(data, oldIndex, newIndex)
    setData(newData)
    changeData(newData)
  }

  const onDelete = (index: number) => {
    const newData = data.filter((_item, idx) => idx !== index)
    setData(newData)
    changeData(newData)
  }

  const onItemChange = (v: any, index: number) => {
    data[index].value = v
    const newData = [...data]
    setData(newData)
    changeData(newData)
  }

  useEffect(() => {
    if (!value || !isJSON(value)) {
      return
    }
    const list = JSON.parse(value)
    console.log(list)
    setData(
      list.map((item: any) => {
        const key = Object.keys(item)[0]
        return {
          type: key,
          value: item[key],
          id: getUUID(),
        }
      }),
    )
  }, [value])

  return (
    <div className={cx(styles['rule-content'], className)}>
      <List
        list={data}
        onSortEnd={onSortEnd}
        axis="xy"
        lockAxis="xy"
        distance={1}
        helperClass="sortable-help-item"
        onDelete={onDelete}
        onChange={onItemChange}
      />
      <div>
        <Dropdown
          overlay={
            <Menu
              items={[
                {
                  key: '1',
                  label: '常量（英文和数字）',
                  disabled: !!data?.find((item) => item.type === 'final'),
                  onClick: () => onAdd('final'),
                },
                {
                  key: '2',
                  label: '连接符（-）',
                  disabled: data?.filter((item) => item.type === 'joint')?.length === 2,
                  onClick: () => onAdd('joint'),
                },
                {
                  key: '3',
                  label: '时间（年月日）',
                  disabled: !!data?.find((item) => item.type === 'time'),
                  onClick: () => onAdd('time'),
                },
              ]}
            />
          }
        >
          <Button type="primary" size="large" icon={<Icon name="add" />}>
            规则
          </Button>
        </Dropdown>
      </div>
    </div>
  )
}
export default CodeRule
