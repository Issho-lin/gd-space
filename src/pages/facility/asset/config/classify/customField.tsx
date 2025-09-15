import { Icon, Select } from '@/components'
import { useApi } from '@/hooks'
import { Empty, Checkbox, Col, Input, Row, Space, Popconfirm, Divider } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import cx from 'classnames'
import styles from './choose.module.less'

interface IP {
  onChange?: (value: number[]) => void
  value?: number[]
  show?: boolean
  classificationId?: number
  visible: boolean
  fieldTypeList?: OptionsType[]
}

const CustomFieldList: React.FC<IP> = ({
  value = [],
  onChange,
  show = true,
  classificationId,
  visible,
  fieldTypeList,
}) => {
  const {
    AssetClassify: { useFormConfigApi },
  } = useApi('Facility')
  const { getCustomFields, customFields, addCustomFields, editCustomFields, deleteCustomFields } =
    useFormConfigApi()

  const [searchVal, setSearchVal] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()

  const fetchList = useCallback(() => {
    if (!classificationId || !visible) return
    getCustomFields({
      isCustom: 1,
      searchKey,
      classificationId,
    })
  }, [classificationId, getCustomFields, searchKey, visible])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [isAdd, setIsAdd] = useState<boolean>(false)
  // 新增自定义字段
  const onAdd = () => {
    setIsAdd(true)
  }

  const [type, setType] = useState<number>()
  const [name, setName] = useState<string>()
  const [isValidate, setIsValidate] = useState(false)

  const [editMap, setEditMap] = useState<
    Map<
      number,
      {
        isEdit: boolean
        name: string
        type: number
        isValidate: boolean
      }
    >
  >(new Map([]))
  // 保存自定义字段
  const onSave = (operate: 'add' | 'edit', id?: number) => {
    // 如果是新增
    if (operate === 'add') {
      setIsValidate(true)
      if (!type || !name) {
        return
      }
      addCustomFields(
        {
          type,
          name,
        },
        () => {
          fetchList()
          setIsAdd(false)
          setType(undefined)
          setName(undefined)
          setIsValidate(false)
        },
      )
      return
    }
    if (!id) {
      return
    }
    // 编辑
    if (operate === 'edit') {
      const item = editMap.get(id)
      console.log(item)

      setEditMap((map) => {
        if (!item) {
          return map
        }
        map.set(id, {
          ...item,
          isValidate: true,
          isEdit: false,
        })
        return new Map(map)
      })
      if (!item?.name || !item.type) {
        return
      }
      editCustomFields(
        {
          id,
          type: item.type,
          name: item.name,
        },
        () => {
          fetchList()
          setEditMap((map) => {
            if (!item) {
              return map
            }
            map.set(id, {
              ...item,
              isEdit: false,
              isValidate: false,
            })
            return new Map(map)
          })
        },
      )
      return
    }
  }
  // 取消
  const onCancel = (operate: 'add' | 'edit', id?: number) => {
    if (operate === 'add') {
      setIsAdd(false)
      setType(undefined)
      setName(undefined)
      return
    }
    if (!id) {
      return
    }
    console.log(operate, id)
    // 编辑
    if (operate === 'edit') {
      setEditMap((map) => {
        const item = map.get(id)
        if (!item) {
          return map
        }
        map.set(id, {
          ...item,
          isEdit: false,
        })
        return new Map(map)
      })
      return
    }
  }

  // 编辑自定义字段
  const onEdit = (item: (typeof customFields)[0]) => {
    setEditMap((map) => {
      map.set(item.id, {
        name: item.name,
        type: item.type,
        isEdit: true,
        isValidate: false,
      })
      return new Map(map)
    })
  }

  // 编辑修改自定义字段
  const onChangeEditVal = (id: number, key: 'name' | 'type', v: string) => {
    setEditMap((map) => {
      const item = map.get(id)
      if (!item) {
        return map
      }
      map.set(id, {
        ...item,
        [key]: v,
      })
      return new Map(map)
    })
  }

  // 删除自定义字段
  const onDelete = (id: number) => {
    deleteCustomFields({ id }, () => {
      fetchList()
    })
  }

  //   const [checkedKeys, setCheckedKeys] = useState<number[]>([])
  const typeMap = useMemo(() => {
    if (!fieldTypeList?.length) {
      return new Map([])
    }
    return new Map(fieldTypeList.map((item) => [item.value, item.label]))
  }, [fieldTypeList])

  const checkedList = useMemo(() => {
    if (!customFields?.length) {
      return []
    }
    return customFields.filter((item) => value.includes(item.id))
  }, [customFields, value])

  // 取消选择
  const onClose = (id: number) => {
    // setCheckedKeys((keys) => keys.filter((key) => key !== id))
    onChange?.(value.filter((key) => key !== id))
  }
  // 全选
  const onCheckAll = () => {
    // setCheckedKeys(customFields?.map((item) => item.id) || [])
    onChange?.(customFields?.map((item) => item.id) || [])
  }
  // 清空
  const onClear = () => {
    // setCheckedKeys([])
    onChange?.([])
  }

  return (
    <Row className={styles.box} style={{ display: show ? 'flex' : 'none' }}>
      <Col span={14}>
        <div className={styles.title} style={{ paddingLeft: 10 }}>
          <a onClick={onCheckAll}>全选</a>
          <a onClick={onAdd}>新增</a>
        </div>
        <Input.Search
          placeholder="输入关键字查询"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          onSearch={setSearchKey}
          style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
        />
        <div className={styles['check-body']}>
          {customFields?.length ? (
            <Checkbox.Group style={{ width: '100%' }} onChange={onChange as any} value={value}>
              <Row>
                {customFields.map((item) => (
                  <Col
                    span={24}
                    key={item.id}
                    style={{
                      lineHeight: '36px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    {editMap.get(item.id)?.isEdit ? (
                      <>
                        <Checkbox disabled value={item.id}>
                          <Space>
                            <Input
                              className={cx({
                                [styles['error-form']]:
                                  !editMap.get(item.id)?.name && editMap.get(item.id)?.isValidate,
                              })}
                              style={{ width: 180 }}
                              placeholder="输入字段名"
                              value={editMap.get(item.id)?.name}
                              onChange={(e) => onChangeEditVal(item.id, 'name', e.target.value)}
                            />
                            <Select
                              className={cx({
                                [styles['error-form']]:
                                  !editMap.get(item.id)?.type && editMap.get(item.id)?.isValidate,
                              })}
                              style={{ width: 180 }}
                              options={fieldTypeList}
                              placeholder="选择字段类型"
                              value={editMap.get(item.id)?.type}
                              onChange={(v) => onChangeEditVal(item.id, 'type', v)}
                            />
                          </Space>
                        </Checkbox>
                        <Space split={<Divider type="vertical" />}>
                          <a onClick={() => onSave('edit', item.id)}>保存</a>
                          <a onClick={() => onCancel('edit', item.id)}>取消</a>
                        </Space>
                      </>
                    ) : (
                      <>
                        <Checkbox value={item.id} disabled={item.isUsed === 1}>
                          <Space>
                            <span>{item.name}</span>
                            <span>（{(typeMap.get(item.type) as any) ?? '--'}）</span>
                          </Space>
                        </Checkbox>
                        <Space split={<Divider type="vertical" />}>
                          <a onClick={() => onEdit(item)}>编辑</a>
                          <Popconfirm
                            title="确定删除该字段吗？"
                            onConfirm={() => onDelete(item.id)}
                          >
                            <a>删除</a>
                          </Popconfirm>
                        </Space>
                      </>
                    )}
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          )}
          {isAdd && (
            <Row style={{ lineHeight: '36px' }} justify="space-between">
              <Checkbox disabled>
                <Space>
                  <Input
                    className={cx({ [styles['error-form']]: !name && isValidate })}
                    style={{ width: 160 }}
                    placeholder="输入字段名"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Select
                    className={cx({ [styles['error-form']]: !type && isValidate })}
                    style={{ width: 160 }}
                    options={fieldTypeList}
                    placeholder="选择字段类型"
                    value={type}
                    onChange={setType}
                  />
                </Space>
              </Checkbox>
              <Space split={<Divider type="vertical" />}>
                <a onClick={() => onSave('add')}>保存</a>
                <a onClick={() => onCancel('add')}>取消</a>
              </Space>
            </Row>
          )}
        </div>
      </Col>
      <Col span={10}>
        <div className={styles.title} style={{ paddingRight: 10 }}>
          已选({value.length})<a onClick={onClear}>清空</a>
        </div>
        <div className={styles['checked-body']}>
          {checkedList?.length ? (
            checkedList.map((item) => (
              <Row key={item.id}>
                <div className={styles['checked-item']}>
                  <Space>
                    <span>{item.name}</span>
                  </Space>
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

export default CustomFieldList
