import { Checkbox, Input } from 'antd'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styles from './user.module.less'

type ValueType = {
  userId: number
  userName: string
  mobile: string
}

interface IP {
  value?: ValueType[]
  data: ValueType[]
  onChange?: (value?: ValueType[]) => void
}

const UserSelect: React.FC<IP> = ({ value, onChange, data }) => {
  // 数据选择面板显示标识
  const [visible, setVisible] = useState(false)
  // 打开数据选择面板
  const onAddShow = (e: React.MouseEvent) => {
    e.stopPropagation()
    setVisible(true)
  }
  //   查询参数
  const [searchVal, setSearchVal] = useState<string>()
  // 选择用户
  const onCheck = (e: CheckboxChangeEvent, item: ValueType) => {
    if (e.target.checked) {
      onChange?.([...(value ?? []), item])
    } else {
      onChange?.(value?.filter((v) => v.userId !== e.target.value))
    }
  }
  // 删除选择
  const onClose = (id: number) => {
    onChange?.(value?.filter((item) => item.userId !== id) ?? [])
  }
  // 已选择用户map
  const selectedMap = useMemo(() => {
    return new Set(value?.map((item) => item.userId) ?? [])
  }, [value])

  const hideAddShow = useCallback(() => {
    setVisible(false)
    setSearchVal('')
  }, [])

  useEffect(() => {
    document.addEventListener('click', hideAddShow)
    return () => {
      document.removeEventListener('click', hideAddShow)
    }
  }, [hideAddShow])

  const showUserList = useMemo(() => {
    if (!searchVal) {
      return data
    }
    return data.filter((item) => item.userName.includes(searchVal))
  }, [data, searchVal])
  // 全选
  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)

  const onCheckAllChange = useCallback(
    ({ target }: CheckboxChangeEvent) => {
      const { checked } = target
      //   setIndeterminate(false)
      //   setCheckAll(checked)
      if (checked) {
        onChange?.(data)
      } else {
        onChange?.([])
      }
    },
    [onChange, data],
  )

  useEffect(() => {
    setIndeterminate(!!value?.length && value.length < data.length)
    setCheckAll(value?.length === data.length)
  }, [data.length, value?.length])
  // data的旧值
  const preData = useRef<typeof data>([])
  // data改变，需要对应更新value
  useEffect(() => {
    const ids = data.map((item) => item.userId).sort((a, b) => a - b)
    const preIds = preData.current.map((item) => item.userId).sort((a, b) => a - b)
    if (ids.join(',') === preIds.join(',')) {
      return
    }
    const map = new Set(ids)
    // 把data中没有的value过滤掉
    onChange?.(value?.filter((item) => map.has(item.userId)))
    preData.current = data
  }, [data, onChange, value])

  return (
    <div className={styles['user-selector']}>
      <div className={styles['user-list']}>
        {value?.map((item) => {
          return (
            <div key={item.userId} className={styles['user-item']}>
              {item.userName}
              <span className={styles.close} onClick={() => onClose(item.userId)}>
                x
              </span>
            </div>
          )
        })}
        {!value?.length && (
          <span onClick={onAddShow} className={styles.tip}>
            请选择通知对象
          </span>
        )}
        {!!value?.length && (
          <span onClick={onAddShow} className={styles.add}>
            +
          </span>
        )}
      </div>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        style={{ display: visible ? 'block' : 'none' }}
      >
        <div className={styles.title}>
          人员
          <div className={styles.num}>共{data?.length}人</div>
        </div>
        <div className={styles.search}>
          <Input.Search
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onSearch={(v) => console.log(v)}
            enterButton
          />
        </div>

        {showUserList.length > 0 && (
          <div className={styles['check-list']}>
            <Checkbox
              indeterminate={indeterminate}
              checked={checkAll}
              onChange={onCheckAllChange}
              style={{ fontWeight: 600 }}
            >
              全选
            </Checkbox>
            {showUserList.map((item) => {
              return (
                <Checkbox
                  checked={selectedMap.has(item.userId)}
                  value={item.userId}
                  key={item.userId}
                  onChange={(e) => onCheck(e, item)}
                >
                  {item.userName}
                </Checkbox>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default UserSelect
