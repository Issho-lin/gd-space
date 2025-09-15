import { Icon } from '@/components'
import { useApi } from '@/hooks'
import { Empty, Checkbox, Col, Input, Row } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import cx from 'classnames'
import styles from './choose.module.less'
import { arrUnique } from '@/utils/array'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'

interface IP {
  onChange?: (value: number[]) => void
  value?: number[]
  show?: boolean
  classificationId?: number
  visible: boolean
}

const DefaultFieldList: React.FC<IP> = ({
  onChange,
  value = [],
  show = true,
  classificationId,
  visible,
}) => {
  const {
    AssetClassify: { useFormConfigApi },
  } = useApi('Facility')
  const { getDefaultFieldsType, defFieldsTypeList, getDefaultFields, defaultFields } =
    useFormConfigApi()

  useEffect(() => {
    getDefaultFieldsType()
  }, [getDefaultFieldsType])

  const [typeId, setTypeId] = useState<number>()

  const [searchVal, setSearchVal] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()

  useEffect(() => {
    if (!typeId || !classificationId || !visible) {
      return
    }
    getDefaultFields({ typeId, searchKey, classificationId })
  }, [classificationId, getDefaultFields, searchKey, typeId, visible])

  useEffect(() => {
    if (defFieldsTypeList?.length) {
      setTypeId(defFieldsTypeList[0].id)
    }
  }, [defFieldsTypeList])

  //   const [checkedKeys, setCheckedKeys] = useState<number[]>([])
  const [allList, setAllList] = useState<typeof defaultFields>([])

  useEffect(() => {
    setAllList((pre) => {
      return arrUnique([...pre, ...defaultFields], 'id')
    })
  }, [defaultFields])

  const checkedList = useMemo(() => {
    if (!allList?.length) {
      return []
    }
    return allList.filter((item) => value.includes(item.id))
  }, [allList, value])

  // 取消选择
  const onClose = (id: number) => {
    // setCheckedKeys((keys) => keys.filter((key) => key !== id))
    onChange?.(value.filter((key) => key !== id))
  }
  // 全选
  const onCheckAll = () => {
    // setCheckedKeys((keys) => [...keys, ...(defaultFields?.map((item) => item.id) || [])])
    onChange?.([...value, ...(defaultFields?.map((item) => item.id) || [])])
  }
  // 清空
  const onClear = () => {
    // setCheckedKeys([])
    onChange?.([])
  }

  const onCheck = (e: CheckboxChangeEvent) => {
    console.log(e)
    if (e.target.checked) {
      //   setCheckedKeys((keys) => [...keys, e.target.value])
      onChange?.([...value, e.target.value])
    } else {
      //   setCheckedKeys((keys) => keys.filter((key) => key !== e.target.value))
      onChange?.(value.filter((key) => key !== e.target.value))
    }
  }

  return (
    <Row className={styles.box} style={{ display: show ? 'flex' : 'none' }}>
      <Col span={8}>
        <div className={styles.title}>默认字段</div>
        <div className={styles.body}>
          <ul className={styles['classify-list']}>
            {defFieldsTypeList.map((item) => (
              <li
                key={item.id}
                className={cx(styles['classify-list-item'], {
                  [styles['classify-list-item-active']]: typeId === item.id,
                })}
                onClick={() => setTypeId(item.id)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </Col>
      <Col span={8}>
        <div className={styles.title}>
          <span>选择</span>
          <a onClick={onCheckAll}>全选</a>
        </div>
        <Input.Search
          placeholder="输入关键字查询"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          onSearch={setSearchKey}
          style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
        />
        <div className={styles['check-body']}>
          {defaultFields?.length ? (
            <Checkbox.Group value={value}>
             <Row>
             {defaultFields.map((item) => (
                <Col span={24} key={item.id} style={{ lineHeight: '36px' }}>
                  <Checkbox value={item.id} disabled={item.isUsed === 1} onChange={onCheck}>
                    {item.name}
                  </Checkbox>
                </Col>
              ))}
             </Row>
            </Checkbox.Group>
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          )}
        </div>
      </Col>
      <Col span={8}>
        <div className={styles.title}>
          <span>已选（{checkedList.length}）</span>
          <a onClick={onClear}>清空</a>
        </div>
        <div className={styles['checked-body']}>
          {checkedList?.length ? (
            checkedList.map((item) => (
              <Row key={item.id}>
                <div className={styles['checked-item']}>
                  {item.name}
                  <Icon
                    name="close-circle-fill"
                    color="#c0c4cc"
                    className={styles['close-icon']}
                    onClick={() => onClose(item.id)}
                  />
                </div>
              </Row>
            ))
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          )}
        </div>
      </Col>
    </Row>
  )
}

export default DefaultFieldList
