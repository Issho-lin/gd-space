import { useApi } from '@hooks'
import { chunk } from 'lodash-es'
import { Modal } from '@/components'
import VirtualList from 'rc-virtual-list'
import styles from './selectField.module.less'
import { RightCircleOutlined } from '@ant-design/icons'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Row, Col, Checkbox, Divider, Empty, Tag, Input, Flex } from 'antd'
import { useLocation } from 'react-router-dom'
import type { EnergyCfg } from '@/api/energy'

interface IProps {
  visible: boolean
  initConfirmKeys?: number[]
  onCancel?: () => void
  onFinish?: (values: EnergyCfg.ResEnergyFieldList[]) => void
}
const SelectField: React.FC<IProps> = ({ visible, onCancel, onFinish, initConfirmKeys }) => {
  const location = useLocation()

  const { useEnergyFormFieldCfgApi } = useApi('EnergyCfg')
  const { list, queryFormFieldApi } = useEnergyFormFieldCfgApi()
  //--
  const [checkedKeys, setCheckedKeys] = useState<number[]>([])
  const onCheck = (e: CheckboxChangeEvent) => {
    if (e.target.checked) {
      setCheckedKeys((keys) => [...keys, e.target.value])
    } else {
      setCheckedKeys((keys) => keys.filter((key) => key !== e.target.value))
    }
  }
  const [confirmKeys, setConfirmKeys] = useState<number[]>([])
  const onTransfer = () => {
    setConfirmKeys(checkedKeys)
  }
  const onClose = (id: number) => {
    setConfirmKeys((keys) => keys.filter((key) => key !== id))
  }

  const confirmList = useMemo(() => {
    return list.filter((item) => confirmKeys.includes(item.id))
  }, [confirmKeys, list])

  const showConfirmList = useMemo<{ key: number; list: EnergyCfg.ResEnergyFieldList[] }[]>(() => {
    return chunk(confirmList, 3).map((item: EnergyCfg.ResEnergyFieldList[], index: number) => ({
      key: index,
      list: item,
    }))
  }, [confirmList])
  //--
  const [indeterminate, setIndeterminate] = useState(false)
  const [inputValue, setInputValue] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()
  const [checkAll, setCheckAll] = useState(false)
  const onCheckAllChange = useCallback(
    ({ target }: CheckboxChangeEvent) => {
      const { checked } = target
      if (checked) {
        setCheckedKeys(list.map((item) => item.id))
      } else {
        setCheckedKeys([])
      }
    },
    [list],
  )
  const onClear = () => {
    setConfirmKeys([])
  }
  //--
  const checkableList = useMemo<{ key: number; list: EnergyCfg.ResEnergyFieldList[] }[]>(() => {
    return chunk(
      list.filter(
        (item) => !confirmKeys.includes(item.id) && item.fieldName.includes(searchKey ?? ''),
      ),
      3,
    ).map((item: EnergyCfg.ResEnergyFieldList[], index: number) => ({
      key: index,
      list: item,
    }))
  }, [list, confirmKeys, searchKey])
  //--
  useEffect(() => {
    setIndeterminate(!!checkedKeys?.length && checkedKeys.length < list.length)
    setCheckAll(checkedKeys?.length === list.length && checkedKeys?.length !== 0)
  }, [checkedKeys.length, list.length])

  useEffect(() => {
    if (location.state.projectId === undefined) return
    queryFormFieldApi.run({ projectId: location.state.projectId })
  }, [queryFormFieldApi.run, location])

  useEffect(() => {
    if (!visible) {
      setCheckedKeys([])
      setInputValue(undefined)
      setSearchKey(undefined)
    } else {
      setCheckedKeys(initConfirmKeys ?? [])
      setConfirmKeys(initConfirmKeys ?? [])
    }
  }, [visible, initConfirmKeys])
  const onOk = () => {
    onFinish?.(confirmList)
  }
  return (
    <Modal open={visible} onCancel={onCancel} title="字段管理" width={860} onOk={onOk}>
      <Row>
        <Col span={11}>
          <Row justify="space-between" align="middle" style={{ paddingBottom: '10px' }}>
            <Input.Search
              placeholder="输入关键字查询"
              style={{ width: 220 }}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onSearch={setSearchKey}
            />
            <Checkbox
              indeterminate={indeterminate}
              checked={checkAll}
              onChange={onCheckAllChange}
              style={{ fontWeight: 600 }}
            >
              全选
            </Checkbox>
          </Row>
          {checkableList.length > 0 ? (
            <VirtualList height={300} itemKey="key" itemHeight={22} data={checkableList}>
              {(item) => (
                <div className={styles.userItem}>
                  <Row key={item.key}>
                    {item.list.map((li) => (
                      <Col key={li.id} span={24}>
                        <Checkbox
                          checked={checkedKeys.includes(li.id)}
                          value={li.id}
                          onChange={onCheck}
                        >
                          <p className={styles.userName} title={li.fieldName}>
                            {li.fieldName}
                          </p>
                        </Checkbox>
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </VirtualList>
          ) : (
            <Flex style={{ height: 300 }}>
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: 'auto' }} />
            </Flex>
          )}
        </Col>
        <Col span={2} style={{ textAlign: 'center', position: 'relative' }}>
          <Divider type="vertical" style={{ height: '100%' }} />
          <RightCircleOutlined className={styles['transfer-icon']} onClick={onTransfer} />
        </Col>
        <Col span={11}>
          <Row justify="space-between" align="middle" style={{ paddingBottom: '10px' }}>
            已选（{confirmList.length}）<a onClick={onClear}>清空</a>
          </Row>
          {showConfirmList.length > 0 ? (
            <VirtualList height={300} itemKey="key" itemHeight={22} data={showConfirmList}>
              {(item) => (
                <Row key={item.key}>
                  {item.list.map((li) => (
                    <Col key={li.id}>
                      <Tag
                        closable
                        onClose={() => onClose(li.id)}
                        style={{ fontSize: 14, padding: '2px 12px', marginBottom: 6 }}
                      >
                        {li.fieldName}
                      </Tag>
                    </Col>
                  ))}
                </Row>
              )}
            </VirtualList>
          ) : (
            <Flex style={{ height: 300 }}>
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: 'auto' }} />
            </Flex>
          )}
        </Col>
      </Row>
    </Modal>
  )
}
export default SelectField
