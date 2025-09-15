import { Row, Col, Input, Tree, Checkbox, Empty, Space } from 'antd'
import { Icon } from '@components'
import { useParams } from 'react-router-dom'
import styles from './device-select.module.less'
import React, { useCallback, useEffect, useMemo, useState, useImperativeHandle } from 'react'
import type { TreeProps } from 'antd'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import VirtualList from 'rc-virtual-list'
import { useApi } from '@hooks'
import { useTranslation } from 'react-i18next'
const updateTreeData = (list: any[], key: React.Key, children: any[]): any[] =>
  list.map((node) => {
    if (node.value === key) {
      return {
        ...node,
        children: children.map((v) => ({
          ...v,
          parent: node,
        })),
      }
    }
    if (node.children) {
      return {
        ...node,
        children: updateTreeData(node.children, key, children),
      }
    }
    return node
  })
interface IP {
  onChange?: (v: number[]) => void
}
export interface IRef {
  fetchCheckedDeviceList?: () => void
}
const DeviceSelect: React.ForwardRefRenderFunction<IRef, IP> = ({ onChange }, ref) => {
  const { t } = useTranslation('open')
  const params = useParams<{
    id: string
  }>()
  const {
    useFetchProductOptionsApi,
    useFetchProductSubCategoryOptionsApi,
    useFetchProductCategoryOptionsApi,
  } = useApi('Common')
  const { fetchProductOptions } = useFetchProductOptionsApi()
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const { useDeviceManageApi, useBindDeviceApi } = useApi('DeviceManage')
  const { fetchDeviceList, deviceList } = useDeviceManageApi()
  const { queryBindDevicePageApi, devicePages } = useBindDeviceApi()
  const fetchCheckedDeviceList = useCallback(() => {
    if (!params.id) return
    queryBindDevicePageApi({
      deviceId: params.id,
      pageSize: -1,
      pageNum: 1,
    })
  }, [params])
  useEffect(() => {
    fetchCheckedDeviceList()
  }, [fetchCheckedDeviceList])
  useImperativeHandle(
    ref,
    () => ({
      fetchCheckedDeviceList,
    }),
    [fetchCheckedDeviceList],
  )
  const [options, setOptions] = useState<any[]>([])
  const [searchVal, setSearchVal] = useState<string>()
  const [searchDeviceVal, setSearchDeviceVal] = useState<string>()
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [productId, setProductId] = useState<number>()
  const [categoryId, setCategoryId] = useState<string>()
  const [subCategoryId, setSubCategoryId] = useState<string>()
  useEffect(() => {
    fetchDeviceList({
      pageSize: -1,
      productId,
      categoryId,
      subCategoryId,
    })
  }, [productId, categoryId, subCategoryId])
  const onSelect: TreeProps['onSelect'] = (selectedKeysValue, { selectedNodes }) => {
    if (selectedNodes.length) {
      const target = selectedNodes[0]
      if (target.level === 1) {
        setCategoryId(target.value)
      } else if (target.level === 2) {
        setSubCategoryId(target.value)
        setCategoryId(target.parent.value)
      } else {
        setProductId(target.value)
        setSubCategoryId(target.parent.value)
        setCategoryId(target.parent.parent.value)
      }
    } else {
      setProductId(undefined)
      setCategoryId(undefined)
      setSubCategoryId(undefined)
    }
    setSelectedKeys(selectedKeysValue)
  }
  const deviceListFilter = useMemo(() => {
    return deviceList.filter((v) => v.productName.includes(searchDeviceVal ?? ''))
  }, [searchDeviceVal, deviceList])
  const treeData = useMemo(() => {
    const loop = (data: any[], cache: any[] = []): any[] => {
      const arr = data.filter((v) => v.label.includes(searchVal ?? ''))
      arr.forEach((v, i) => {
        if (v.isLeaf) {
          const childs = loop(v.children, [])
          arr[i].children = childs
        }
      })
      return arr
    }
    return loop(options, [])
  }, [searchVal, options])
  const loadData = useCallback(
    async (targetOption) => {
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchProductSubCategoryOptions({
          productCategoryId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchProductOptions({
          subCategoryId: targetOption.value,
          status: 1,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        setOptions((origin) => [...updateTreeData(origin, targetOption.key, res)])
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
    },
    [fetchProductOptions, fetchProductSubCategoryOptions, options],
  )
  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])
  useEffect(() => {
    fetchProductOptions({
      status: 1,
    })
  }, [fetchProductOptions])
  useEffect(() => {
    setOptions(
      categoryOptions.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [categoryOptions])
  const [checkedList, setCheckedList] = useState<any[]>([])
  useEffect(() => {
    setCheckedList(
      devicePages.map((v) => ({
        deviceId: v.relationDeviceId,
        deviceName: v.deviceName,
      })),
    )
  }, [devicePages])
  const checkedKeys = useMemo(() => {
    return checkedList.map((item) => item.deviceId)
  }, [checkedList])
  useEffect(() => {
    onChange?.(checkedList.map((v) => v.deviceId))
  }, [checkedKeys, onchange])
  const onCheck = (e: CheckboxChangeEvent, item: any) => {
    if (e.target.checked) {
      setCheckedList((list) => [...list, item])
    } else {
      setCheckedList((list) => list.filter((li) => li.deviceId !== item.deviceId))
    }
  }
  const onClose = (item: any) => {
    setCheckedList((list) => list.filter((li) => li.deviceId !== item.deviceId))
  }
  const onAll = useCallback(() => {
    setCheckedList(deviceList)
  }, [deviceList])
  const onClear = () => {
    setCheckedList([])
  }
  return (
    <div className={styles.main}>
      <Row className={styles.box} justify="center">
        <Col span={8}>
          <div className={styles.title}>{t('$选择产品类型$')}</div>
          <Input.Search
            value={searchVal}
            placeholder={t('$输入关键字查询$')}
            onChange={(e) => setSearchVal(e.target.value)}
            style={{
              width: 'calc(100% - 40px)',
              margin: '20px 20px 0',
            }}
          />
          <div className={styles['check-body']}>
            <Tree
              fieldNames={{
                key: 'value',
                title: 'label',
              }}
              onSelect={onSelect}
              selectedKeys={selectedKeys}
              treeData={treeData}
              loadData={loadData}
              height={innerHeight * 0.6 - 220 + 52}
            />
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.title}>
            <span>{t('$选择设备$')}</span>
            <a onClick={onAll}>{t('$全选$')}</a>
          </div>
          <Input.Search
            value={searchDeviceVal}
            onChange={(e) => setSearchDeviceVal(e.target.value)}
            placeholder={t('$输入关键字查询$')}
            style={{
              width: 'calc(100% - 40px)',
              margin: '20px 20px 0',
            }}
          />
          <div className={styles['check-body']}>
            {deviceListFilter?.length ? (
              <VirtualList
                itemKey="id"
                itemHeight={36}
                height={innerHeight * 0.6 - 220 + 52}
                data={deviceListFilter}
              >
                {(item) => (
                  <Row key={item.deviceId} title={item.deviceName}>
                    <Checkbox
                      value={item.deviceId}
                      onChange={(e) => onCheck(e, item)}
                      checked={checkedKeys.includes(item.deviceId)}
                      style={{
                        lineHeight: '36px',
                        height: '36px',
                      }}
                    >
                      {item.deviceName}
                    </Checkbox>
                  </Row>
                )}
              </VirtualList>
            ) : (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                style={{
                  margin: '40px auto',
                }}
              />
            )}
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.title}>
            <span>
              {t('$已选设备($')}
              {checkedList.length})
            </span>
            <a onClick={onClear}>{t('$清空$')}</a>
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
                  <Row key={item.deviceId}>
                    <div className={styles['checked-item']}>
                      <Space title={item.deviceName}> {item.deviceName}</Space>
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
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                style={{
                  margin: '40px auto',
                }}
              />
            )}
          </div>
        </Col>
      </Row>
    </div>
  )
}
export default React.forwardRef(DeviceSelect)
