import { Icon, Modal, Search, Select } from '@/components'
import { Checkbox, Col, Empty, InputNumber, message, Row } from 'antd'
import type { CategoryValue } from './materialType'
import Tree from './materialType'
import styles from './pickMaterial.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useLocation } from '@/hooks'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
// import { uniqWith, isEqual } from 'lodash'
import uniqWith from 'lodash/uniqWith'
import isEqual from 'lodash/isEqual'
import type { ResMaterialStock } from '@/api/facility/stash/materiel'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (data: { list: ResMaterialStock[]; projectId: number; storehouseId: number }) => void
  selectedList?: ResMaterialStock[]
  confirmLoading?: boolean
}

const PickMaterial: React.FC<IP> = ({ visible, onCancel, onSubmit, confirmLoading }) => {
  const {
    query: { projectId },
  } = useLocation<{ projectId: number }>()

  const {
    // AssetLedger: { useAssetDeviceApi },
    StashManage: { useStashListByProject },
    StashMateriel: { useMaterialStockList },
  } = useApi('Facility')
  const { stashList, fetchStashListByProject } = useStashListByProject()

  const { getMaterialStockList, materialList } = useMaterialStockList()

  const [classificationId, setClassificationId] = useState<number>()
  const [searchValue, setSearchValue] = useState<string>()
  const [inputVal, setInputVal] = useState<string>()
  const [storehouseId, setStorehouseId] = useState<number>()

  useEffect(() => {
    if (!projectId || !visible) {
      return
    }
    fetchStashListByProject({ projectId })
  }, [fetchStashListByProject, projectId, visible])

  useEffect(() => {
    if (!projectId || !visible || !storehouseId) {
      return
    }
    getMaterialStockList({
      projectId: +projectId,
      classificationId,
      searchValue,
      storehouseId,
    })
  }, [classificationId, getMaterialStockList, projectId, searchValue, storehouseId, visible])

  useEffect(() => {
    if (!visible) {
      setInputVal(undefined)
      setSearchValue(undefined)
      setClassificationId(undefined)
      setStorehouseId(undefined)
    }
  }, [visible])

  const onChangeCategory = useCallback((value: CategoryValue) => {
    console.log(value)
    setClassificationId(value.classificationId)
  }, [])

  const [checkedList, setCheckedList] = useState<typeof materialList>([])

  useEffect(() => {
    if (!visible) {
      setCheckedList([])
    }
  }, [visible])

  const onCheck = (e: CheckboxChangeEvent, item: ResMaterialStock) => {
    console.log(e)
    if (e.target.checked) {
      setCheckedList((list) => [...list, { ...item, applyQty: item.stockQty > 0 ? 1 : 0 }])
    } else {
      setCheckedList((list) => list.filter((li) => li.materialId !== item.materialId))
    }
  }

  // 全选
  const onCheckAll = () => {
    setCheckedList((list) =>
      uniqWith(
        [
          ...list,
          ...materialList.map((item) => ({ ...item, applyQty: item.stockQty > 0 ? 1 : 0 })),
        ],
        isEqual,
      ),
    )
  }

  const checkedKeys = useMemo(() => {
    return checkedList.map((item) => item.materialId)
  }, [checkedList])

  // 取消选择
  const onClose = (id: number) => {
    setCheckedList((list) => list.filter((item) => item.materialId !== id))
  }
  // 清空
  const onClear = () => {
    setCheckedList([])
  }

  const onOk = () => {
    if (!projectId || !storehouseId) {
      message.info('请选择仓库')
      return
    }
    if (checkedList.length === 0) {
      message.info('请选择物料')
      return
    }
    if (checkedList.some((item) => item.applyQty === 0)) {
      message.info('领用数量不能为0，请注意物料库存')
      return
    }
    onSubmit?.({
      projectId,
      storehouseId,
      list: checkedList,
    })
  }

  // 修改数量
  const onChangeQty = (item: ResMaterialStock, value: number) => {
    setCheckedList((list) =>
      list.map((li) => {
        if (li.materialId === item.materialId) {
          return { ...li, applyQty: value }
        }
        return li
      }),
    )
  }

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={1080}
      title="领料"
      onOk={onOk}
      forceRender={false}
      confirmLoading={confirmLoading}
    >
      <Select
        style={{ width: 300, marginBottom: 16 }}
        value={storehouseId}
        onChange={setStorehouseId}
        allowClear
        placeholder="请选择仓库"
      >
        {stashList.map((item) => (
          <Select.Option key={item.id} value={item.id}>
            {item.storehouseName}
          </Select.Option>
        ))}
      </Select>
      <Row className={styles.box}>
        <Col span={8}>
          <div className={styles.title}>材料类型</div>
          <Tree visible={visible} onChange={onChangeCategory} />
        </Col>
        <Col span={8}>
          <div className={styles.title}>
            <span>领料</span>
            <a onClick={onCheckAll}>全选</a>
          </div>
          <Search
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onSearch={setSearchValue}
            placeholder="输入物料名称/物料编码/规格搜索"
            style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
          />
          <div className={styles['check-body']}>
            {materialList?.length ? (
              <Checkbox.Group value={checkedKeys}>
                <Row>
                  {materialList.map((item) => (
                    <Col key={item.materialId} style={{ lineHeight: '36px' }}>
                      <Checkbox value={item.materialId} onChange={(e) => onCheck(e, item)}>
                        {item.materialName}_{item.materialSpecs}-{item.unitOfMeas}-[库存：
                        {item.stockQty}]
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
            <span>已选材料（{checkedList.length}）</span>
            <a onClick={onClear}>清空</a>
          </div>
          <div className={styles['checked-body']}>
            {checkedList?.length ? (
              checkedList.map((item) => (
                <Row key={item.materialId}>
                  <div className={styles['checked-item']}>
                    {item.materialName}_{item.materialSpecs}
                    <div className={styles['checked-item-right']}>
                      <InputNumber
                        min={0}
                        max={item.stockQty}
                        size="small"
                        value={item.applyQty}
                        style={{ width: 60, marginRight: 10 }}
                        onChange={(v) => onChangeQty(item, v as number)}
                      />
                      <Icon
                        name="close-circle-fill"
                        color="#c0c4cc"
                        className={styles['close-icon']}
                        onClick={() => onClose(item.materialId)}
                      />
                    </div>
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
export default PickMaterial
