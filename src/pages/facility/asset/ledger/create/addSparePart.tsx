import { Modal, Select, Icon } from '@/components'
import type { ResSparePart } from '@/api/facility/asset/ledger'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import { Input, Row, Col, Empty, TreeSelect, Checkbox } from 'antd'
import styles from './addDevice.module.less'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { arrUnique } from '@/utils/array'
interface IProps {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (data: ResSparePart[]) => void
  projectId?: number
  selectedKeys?: number[]
}
const AddSparePart: React.FC<IProps> = ({
  visible,
  onCancel,
  onSubmit,
  projectId,
  selectedKeys,
}) => {
  const [storehouseId, setStorehouseId] = useState<any>(undefined)
  const [classificationId, setClassificationId] = useState<any>(undefined)
  const [searchKey, setSearchKey] = useState<string | undefined>(undefined)
  // 选中 备件 key
  const [checkedKeys, setCheckedKeys] = useState<number[]>([])
  //仓库
  const {
    StashClassify: { useStashClassifyApi },
    AssetLedger: { useAssetSpareApi },
    StashManage: { useStashListByProject },
  } = useApi('Facility')
  const { stashClassifyTree, getStashClassifyTree } = useStashClassifyApi()
  const { stashList, fetchStashListByProject } = useStashListByProject()
  // 备品备件 API
  const { spareList, getSpareByCategoryAndProject } = useAssetSpareApi()
  useEffect(() => {
    if (!projectId) return
    fetchStashListByProject({ projectId: projectId })
  }, [fetchStashListByProject, projectId])
  useEffect(() => {
    getStashClassifyTree({})
  }, [getStashClassifyTree])
  useEffect(() => {
    setStorehouseId(stashList[0]?.id)
  }, [stashList])

  const fetchList = useCallback(
    (key) => {
      if (!projectId || !storehouseId) return
      const params = {
        projectId,
        isSpareParts: 1,
        storehouseId,
        searchValue: key,
        classificationId,
      }
      getSpareByCategoryAndProject(params)
    },
    [projectId, storehouseId, classificationId, getSpareByCategoryAndProject],
  )
  // 全选
  const onCheckAll = () => {
    setCheckedKeys((keys) => [...keys, ...(spareList?.map((item) => item.materialId) || [])])
  }
  // 单选
  const onCheck = (e: CheckboxChangeEvent) => {
    if (e.target.checked) {
      // 选中
      setCheckedKeys((keys) => [...keys, e.target.value])
    } else {
      // 取消
      setCheckedKeys((keys) => keys.filter((key) => key !== e.target.value))
    }
  }
  // 反单选
  const onClose = (id: number) => {
    setCheckedKeys((keys) => keys.filter((key) => key !== id))
  }
  // 清空
  const onClear = () => {
    setCheckedKeys([])
  }
  const [allList, setAllList] = useState<typeof spareList>([])
  useEffect(() => {
    setAllList((pre) => {
      return arrUnique([...pre, ...spareList], 'materialId')
    })
  }, [spareList])
  const checkedList = useMemo(() => {
    return allList.filter((item) => checkedKeys.includes(item.materialId))
  }, [checkedKeys, allList])

  const onOk = () => {
    onSubmit?.(checkedList)
  }
  useEffect(() => {
    if (!selectedKeys) {
      return
    }
    setCheckedKeys(selectedKeys)
  }, [selectedKeys])
  useEffect(() => {
    fetchList(undefined)
  }, [fetchList])
  return (
    <Modal open={visible} onCancel={onCancel} width={960} title="新增备品备件" onOk={onOk}>
      <Row justify="end" align="middle" style={{ marginBottom: '20px' }}>
        <Col>
          <label>选择仓库:</label>
          <Select
            style={{ width: '200px', marginRight: '20px', marginLeft: '10px' }}
            placeholder="请选择仓库"
            value={storehouseId}
            onChange={(v: number) => setStorehouseId(v)}
          >
            {stashList.map((item: any) => (
              <Select.Option key={item?.id} value={item?.id}>
                {item?.storehouseName}
              </Select.Option>
            ))}
          </Select>
        </Col>
        <Col>
          <label>选择备品分类:</label>
          <TreeSelect
            style={{ width: '200px', marginRight: '20px', marginLeft: '10px' }}
            showSearch
            placeholder="请选择备品分类"
            dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
            allowClear
            treeDefaultExpandAll
            treeData={stashClassifyTree as any[]}
            fieldNames={{ label: 'classificationName', value: 'id' }}
            onSelect={(id: number) => setClassificationId(id)}
            onClear={() => setClassificationId(undefined)}
          />
        </Col>
        <Col>
          <Input.Search
            placeholder="请输入备品名称/编码"
            style={{ width: '240px' }}
            value={searchKey}
            allowClear
            onChange={(e) => setSearchKey(e.target.value)}
            onSearch={(key) => fetchList(key)}
          />
        </Col>
      </Row>
      <Row justify="center" className={styles.box}>
        <Col span={12}>
          <div className={styles.title}>
            <span>选择物料</span>
            <a onClick={onCheckAll}>全选</a>
          </div>
          <div className={styles['check-body']}>
            {spareList?.length ? (
              <Checkbox.Group value={checkedKeys}>
                <Row>
                  {spareList.map((item) => (
                    <Col span={24} key={item.id} style={{ lineHeight: '36px' }}>
                      <Checkbox value={item.materialId} onChange={onCheck}>
                        {item.materialName}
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
        <Col span={12}>
          <div className={styles.title}>
            <span>已选物料</span>
            <a onClick={onClear}>清空</a>
          </div>
          <div className={styles['checked-body']}>
            {checkedList?.length ? (
              checkedList.map((item) => (
                <Row key={item.id}>
                  <div className={styles['checked-item']}>
                    {item.materialName}
                    <Icon
                      name="close-circle-fill"
                      color="#c0c4cc"
                      className={styles['close-icon']}
                      onClick={() => onClose(item.materialId)}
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
    </Modal>
  )
}
export default AddSparePart
