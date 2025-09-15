import { Checkbox, Col, Empty, Input, Radio, Row, Space } from 'antd'
import styles from './ModelSelect.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@hooks'
import VirtualList from 'rc-virtual-list'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { EnergyGraph } from '@/api/energy'
import { Icon } from '@components'

interface IP {
  groupKey?: string
  projectId: number
  checkedList: EnergyGraph.ResEnergyModelList[]
  setCheckedList: any
  canGroup?: boolean
}
const ModelSelect: React.FC<IP> = ({
  groupKey,
  projectId,
  checkedList,
  setCheckedList,
  canGroup = false,
}) => {
  const { useEnergyModelApi } = useApi('EnergyGraph')
  const { useModelGroupApi } = useApi('EnergyGroup')
  const { groupList, queryModelGroupListApi } = useModelGroupApi()
  const { queryEnergyModelListApi, modelList } = useEnergyModelApi()

  const [groupId, setGroupId] = useState<number>()
  const fetchList = useCallback(() => {
    queryEnergyModelListApi.run({ searchKey: groupKey, projectId, groupId })
  }, [groupKey, projectId, groupId])
  const [searchGroupVal, setSearchGroupVal] = useState<string>()

  const fetchGroupList = useCallback(() => {
    const params = {
      projectId: projectId,
      searchKey: searchGroupVal,
    }
    queryModelGroupListApi.run(params)
  }, [searchGroupVal, projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    if (canGroup) {
      fetchGroupList()
    }
  }, [fetchGroupList, canGroup])

  const groupOptions = useMemo<{ id: number | undefined; groupName: string }[]>(() => {
    const list = groupList.map((v) => ({ id: v.id, groupName: v.groupName }))
    return [{ id: undefined, groupName: '全部' }, ...list]
  }, [groupList])

  const [searchVal, setSearchVal] = useState<string>()

  const canSelectedModel = useMemo(() => {
    return modelList.filter((item) => item.modelName.includes(searchVal || ''))
  }, [modelList, searchVal])

  const checkedKeys = useMemo(() => {
    return checkedList.map((item) => item.id)
  }, [checkedList])

  const onCheck = (e: CheckboxChangeEvent, item: EnergyGraph.ResEnergyModelList) => {
    if (e.target.checked) {
      setCheckedList((list) => [...list, item])
    } else {
      setCheckedList((list) => list.filter((li) => li.id !== item.id))
    }
  }
  const onClose = (item: EnergyGraph.ResEnergyModelList) => {
    setCheckedList((list) => list.filter((li) => li.id !== item.id))
  }
  const onClear = () => {
    setCheckedList([])
  }
  const onCheckAll = useCallback(() => {
    setCheckedList(canSelectedModel)
  }, [canSelectedModel])

  return (
    <div className={styles.main}>
      <Row className={styles.box} justify="center">
        {canGroup && (
          <Col span={8}>
            <div className={styles.title}>选择组</div>
            <Input.Search
              value={searchVal}
              onChange={(e) => setSearchGroupVal(e.target.value)}
              style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
            />
            <div className={styles['check-body']}>
              <Radio.Group onChange={(e) => setGroupId(e.target.value)} value={groupId}>
                <VirtualList
                  itemKey="id"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 52}
                  data={groupOptions}
                >
                  {(item) => (
                    <Radio
                      key={item.id}
                      value={item.id}
                      style={{ lineHeight: '36px', height: '36px' }}
                    >
                      {item.groupName}
                    </Radio>
                  )}
                </VirtualList>
              </Radio.Group>
            </div>
          </Col>
        )}
        <Col span={canGroup ? 8 : 12}>
          <div className={styles.title}>
            <span>选择模型</span>
            <a onClick={onCheckAll}>全选</a>
          </div>
          <Input.Search
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
          />
          <div className={styles['check-body']}>
            {canSelectedModel?.length ? (
              <VirtualList
                itemKey="id"
                itemHeight={36}
                height={innerHeight * 0.6 - 220 + 52}
                data={canSelectedModel}
              >
                {(item) => (
                  <Row key={item.id}>
                    <Checkbox
                      value={item.id}
                      onChange={(e) => onCheck(e, item)}
                      checked={checkedKeys.includes(item.id)}
                      style={{ lineHeight: '36px', height: '36px' }}
                    >
                      {item.modelName}
                    </Checkbox>
                  </Row>
                )}
              </VirtualList>
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
            )}
          </div>
        </Col>
        <Col span={canGroup ? 8 : 12}>
          <div className={styles.title}>
            <span>已选模型({checkedKeys.length})</span>
            <a onClick={onClear}>清空</a>
          </div>
          <div className={styles['checked-body']}>
            {checkedList?.length ? (
              <VirtualList
                data={checkedList}
                itemKey="id"
                itemHeight={36}
                height={innerHeight * 0.6 - 220 + 104}
              >
                {(item) => (
                  <Row key={item.id}>
                    <div className={styles['checked-item']}>
                      <Space>{item.modelName}</Space>
                      <Icon
                        name="close-circle-fill"
                        color="#c0c4cc"
                        className={styles['close-icon']}
                        onClick={() => onClose(item)}
                      />
                    </div>
                  </Row>
                )}
              </VirtualList>
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
            )}
          </div>
        </Col>
      </Row>
    </div>
  )
}
export default ModelSelect
