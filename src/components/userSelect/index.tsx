import { Icon, Loading } from '@/components'
import { Checkbox, Col, Empty, Input, Row, Tree } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './index.module.less'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import cx from 'classnames'
import { useApi } from '@/hooks'
import { arrUnique } from '@/utils/array'
import VirtualList from 'rc-virtual-list'
import { useTranslation } from 'react-i18next'
interface checkType {
  label: string
  value: number
}
const UserSelect: React.FC<{
  visible: boolean
  postInfo: (v: any) => void
  selectedData: any
}> = ({ visible, postInfo, selectedData }) => {
  const { t } = useTranslation('components')
  const {
    AssetExamine: { useExamine },
  } = useApi('Facility')
  const { fetchStaffList, staffList, staffLoading } = useExamine()
  const [dimensionality, setDimensionality] = useState(1) //维度

  const [sourceData, setSourceData] = useState<checkType[]>([])
  const [checkedKeys, setCheckedKeys] = useState<number[]>([])
  const [employeeCheckedKeys, setEmployeeCheckedKeys] = useState<number[]>([])
  const [roleCheckedKeys, setRoleCheckedKeys] = useState<number[]>([])
  const [inputValue, setInputValue] = useState<string>('')
  const [searchKey, setSearchKey] = useState<string>('')
  //员工数据
  const { useFetchOrgTreeApi } = useApi('Common')
  const { orgTree, fetchOrgTree } = useFetchOrgTreeApi()

  //机构数据
  useEffect(() => {
    fetchOrgTree({
      haveIcon: true,
    })
  }, [fetchOrgTree])
  const [showTree, setShowTree] = useState(false)
  const [selectOrg, setSelectOrg] = useState<any[]>([])
  const [orgTreeShow, setOrgTreeShow] = useState<any[]>([]) //机构
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])

  //机构选择
  const onSelect = useCallback((ids) => {
    if (!ids.length) {
      return
    }
    setSelectOrg(ids)
  }, [])
  useEffect(() => {
    //切换机构获取员工列表
    if (visible && selectOrg[0]) {
      fetchStaffList({
        employeeOrg: selectOrg[0],
        searchKey: searchKey,
      })
    }
  }, [fetchStaffList, searchKey, selectOrg, visible])

  //角色数据
  // const { useAccountApi } = useApi('Account')
  // const { fetchAccountRoles, accountRoles } = useAccountApi()

  // useEffect(() => {
  //   fetchAccountRoles()
  // }, [fetchAccountRoles])

  const {
    Post: { usePostListApi },
  } = useApi('Facility')
  const { fetchPostList, postList } = usePostListApi()
  useEffect(() => {
    if (visible && !postList?.length) {
      fetchPostList()
    }
  }, [fetchPostList, postList.length, visible])

  //根据员工数据或者角色数据设置sourceData
  useEffect(() => {
    if (dimensionality === 2) {
      setSourceData(
        postList?.map((item: any) => {
          return {
            label: item.label,
            value: item.value,
          }
        }),
      )
    } else {
      setSourceData(
        staffList?.map((item: any) => {
          return {
            label: item.employeeName,
            value: item.employeeId,
          }
        }),
      )
    }
  }, [postList, dimensionality, staffList])

  //维度切换
  const handleDimensionality = (type: number) => () => {
    if (staffLoading) return
    setDimensionality(type)
    if (type === 1) {
      setShowTree(true)
      setSelectOrg([orgTree[0]?.orgId])
      setExpandedKeys([orgTree[0]?.orgId])
      setRoleCheckedKeys(checkedKeys)
      setCheckedKeys(employeeCheckedKeys)
    } else {
      setShowTree(false)
      setEmployeeCheckedKeys(checkedKeys)
      setCheckedKeys(roleCheckedKeys)
    }
  }

  //默认值
  useEffect(() => {
    if (visible) {
      setDimensionality(1)
      setSelectOrg([orgTree[0]?.orgId])
      setExpandedKeys([orgTree[0]?.orgId])
      setShowTree(true)
      setOrgTreeShow(orgTree)
    }
  }, [orgTree, visible])

  //回显已经选择的人员或者角色
  useEffect(() => {
    setEmployeeCheckedKeys(
      selectedData?.employeeConfList?.map((item: { employeeId: any }) => item.employeeId) || [],
    )
    setRoleCheckedKeys(
      selectedData?.roleConfList?.map((item: { roleId: any }) => item.roleId) || [],
    )
    setCheckedKeys(
      selectedData?.employeeConfList?.map((item: { employeeId: any }) => item.employeeId) || [],
    )
  }, [selectedData?.employeeConfList, selectedData?.roleConfList])

  //重置
  useEffect(() => {
    if (!visible) {
      setCheckedKeys([])
      setEmployeeCheckedKeys([])
      setRoleCheckedKeys([])
      setInputValue('')
      setSearchKey('')
      setSourceData([])
    }
  }, [visible])
  const onCheck = (e: CheckboxChangeEvent) => {
    if (e.target.checked) {
      setCheckedKeys((keys) => [...keys, e.target.value])
    } else {
      setCheckedKeys((keys) => keys.filter((key) => key !== e.target.value))
    }
  }

  // 取消选择
  const onClose = (id: number) => {
    setCheckedKeys((keys) => keys.filter((key) => key !== id))
  }
  // 清空
  const onClear = () => {
    setCheckedKeys([])
  }
  // 全选
  const onCheckAll = () => {
    setCheckedKeys((keys) => [...keys, ...(sourceData?.map((item) => item?.value) || [])])
  }

  //更新人员或者角色数据
  useEffect(() => {
    if (dimensionality === 1) {
      setEmployeeCheckedKeys(checkedKeys)
    } else {
      setRoleCheckedKeys(checkedKeys)
    }
  }, [checkedKeys, dimensionality])
  const [allList, setAllList] = useState<typeof sourceData>([])
  useEffect(() => {
    setAllList((pre) => {
      return arrUnique([...pre, ...sourceData], 'value')
    })
  }, [sourceData])
  const checkedList = useMemo(() => {
    if (!allList?.length) {
      return []
    }
    return allList.filter((item) => checkedKeys.includes(item.value))
  }, [allList, checkedKeys])

  //传父组件选择的人员和角色
  useEffect(() => {
    const employees = employeeCheckedKeys.map((item) => {
      return {
        employeeId: item,
        employeeName: staffList?.find((i: { employeeId: number }) => i.employeeId === item)
          ?.employeeName,
      }
    })
    const roles = roleCheckedKeys.map((item) => {
      return {
        roleId: item,
        roleName: postList?.find((i) => i.value === item)?.label,
      }
    })
    postInfo({
      employees: employees,
      roles: roles,
    })
  }, [postList, employeeCheckedKeys, postInfo, roleCheckedKeys, staffList])
  return (
    <div className={styles.userSelect}>
      <Loading show={staffLoading} />
      <div className={styles.select}>
        <div className={styles.dimensionality}>
          <div className={styles.top}>{t('$选择维度$')}</div>
          <div className={styles.content}>
            <div
              className={cx(styles.item, dimensionality === 1 ? styles.active : '')}
              onClick={handleDimensionality(1)}
            >
              {t('$项目/人员$')}
            </div>
            <div
              className={cx(styles.item, dimensionality === 2 ? styles.active : '')}
              onClick={handleDimensionality(2)}
            >
              {t('$岗位$')}
            </div>
          </div>
        </div>

        {dimensionality === 1 && (
          <div className={styles.group}>
            <div className={styles.top}>{t('$选择组$')}</div>
            <div className={styles.content}>
              {showTree && orgTree && orgTree.length > 0 && visible && (
                <Tree
                  showIcon
                  treeData={orgTreeShow}
                  onSelect={onSelect}
                  showLine={false}
                  selectedKeys={selectOrg}
                  height={370}
                  expandedKeys={expandedKeys}
                  onExpand={(keys) => {
                    setExpandedKeys(keys)
                  }}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <Row className={styles.box}>
        <Col span={12}>
          <div className={styles.title}>
            <span>
              {t('$选择$')}
              {dimensionality === 1 ? t('$人员$') : t('$岗位$')}
            </span>
            <a onClick={onCheckAll}>{t('$全选$')}</a>
          </div>
          <div className={styles['check-body']}>
            {dimensionality === 1 && (
              <Input.Search
                placeholder={t('$请输入姓名$')}
                style={{
                  width: 160,
                  marginBottom: 10,
                }}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onSearch={setSearchKey}
              />
            )}

            <div className={styles.staffList}>
              {sourceData?.length ? (
                // <Checkbox.Group value={checkedKeys}>
                //   <Row>
                //     {sourceData.map((item: any) => (
                //       <Col span={24} key={item?.value} style={{ lineHeight: '36px' }}>
                //         <Checkbox value={item?.value} onChange={onCheck}>
                //           {item?.label}
                //         </Checkbox>
                //       </Col>
                //     ))}
                //   </Row>
                // </Checkbox.Group>
                <VirtualList
                  itemKey="value"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 52}
                  data={sourceData}
                >
                  {(item) => (
                    <Row key={item?.value}>
                      <Checkbox
                        value={item?.value}
                        onChange={onCheck}
                        checked={checkedKeys.includes(item?.value)}
                        style={{
                          lineHeight: '36px',
                          height: '36px',
                        }}
                      >
                        {item?.label}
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
          </div>
        </Col>
        <Col span={12}>
          <div className={styles.title}>
            <span>
              {t('$已选（$')}
              {checkedList.length}）
            </span>
            <a onClick={onClear}>{t('$清空$')}</a>
          </div>
          <div className={styles['checked-body']}>
            {checkedList?.length ? (
              // checkedList.map((item: any) => (
              //   <Row key={item.value}>
              //     <div className={styles['checked-item']}>
              //       {item.label}
              //       <Icon
              //         name="close-circle-fill"
              //         color="#c0c4cc"
              //         className={styles['close-icon']}
              //         onClick={() => onClose(item.value)}
              //       />
              //     </div>
              //   </Row>
              // ))
              <VirtualList
                data={checkedList}
                itemKey="value"
                itemHeight={36}
                height={innerHeight * 0.6 - 220 + 104}
              >
                {(item) => (
                  <Row key={item?.value}>
                    <div className={styles['checked-item']}>
                      {item?.label}
                      <Icon
                        name="close-circle-fill"
                        color="#c0c4cc"
                        className={styles['close-icon']}
                        onClick={() => onClose(item?.value)}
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
export default UserSelect
