/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:54:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:09:20
 * @Description: 智能巡更-巡更报告
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Table, Button, Modal, Search, Form } from '@/components'
import { buildEquipmentcolumns, equipmentDetailcolumns } from './const'
import { useColumn, useApi } from '@/hooks'
import {
  useCallback,
  useState,
  useMemo,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react'

const Equipment: React.ForwardRefRenderFunction<
  any,
  {
    projectId: any
    changeDevices: (v: any) => void
    form: any
    defaultInfo?: any
    isEdit?: boolean
  }
> = ({ projectId, changeDevices, form, defaultInfo, isEdit }, ref) => {
  const { useTaskEquipmentAPi, useVideoCheckStandardAPi, useTaskEquipmentSearchAPi } =
    useApi('SecurityTask')
  const { taskEquipmentList, fetchTaskEquipmentList } = useTaskEquipmentAPi() //设备详情列表数据
  const { taskEquipmentSearchList, fetchTaskEquipmentSearchList, loading } = useTaskEquipmentSearchAPi() //设备详情搜索列表数据

  const { standardsOptions, fetchStandardsOptions } = useVideoCheckStandardAPi() //稽查标准

  const [equipmentList, setEquipmentList] = useState<any[]>([]) //设备列表
  const [equipmentDetailList, setEquipmenDetailtList] = useState<any[]>([]) //设备详情列表展示数据

  const [equipmentDetailAddList, setEquipmentDetailAddList] = useState<any[]>([]) //设备详情列表选中添加的数据
  const [selectedAddKeys, setSelectedAddKeys] = useState<any[]>([]) //手动更新选择的key

  const [showModel, setShowModel] = useState(false)
  const [searchKey, setSearchKey] = useState('')
  const [searchVal, setSearchVal] = useState('')

  const [devicesList, setDevicesList] = useState<any[]>([])

  const [isCheck, setIsCheck] = useState(false)

  //切换项目获取详情设备list和稽查标准option
  useEffect(() => {
    if (projectId) {
      fetchTaskEquipmentList({ projectId })
    }
  }, [fetchTaskEquipmentList, projectId])

  useEffect(() => {
    if (projectId && searchKey) {
      fetchTaskEquipmentSearchList({ projectId, searchKey })
    }
  }, [fetchTaskEquipmentSearchList, projectId, searchKey])

  useEffect(() => {
    if (projectId) {
      fetchStandardsOptions({ projectId })
    }
  }, [fetchStandardsOptions, projectId])

  useEffect(() => {
    setEquipmenDetailtList(taskEquipmentList)
  }, [taskEquipmentList])

  //搜索
  const handleSearch = useCallback((val) => {
    setSearchKey(val)
    setSearchVal(val)
  }, [])

  //搜索后过滤数据 直接修改equipmentDetailList会导致选中禁用失效
  useEffect(() => {
    if (searchKey) {
      const searchAry: any[] = [] //搜索的idlist
      const deleteAry: any[] = [] //搜索后需要隐藏的数据
      taskEquipmentSearchList.map((item: any) => {
        searchAry.push(item.deviceId)
      })

      equipmentDetailList.map((item: any) => {
        if (!searchAry.includes(item.deviceId)) {
          deleteAry.push(item.deviceId)
        }
      })

      deleteAry.forEach((id) => {
        const node: any = document.getElementsByClassName(id)[0]
        if (node && node.style) {
          node.style.display = 'none'
        }
      })

      searchAry.forEach((id) => {
        const node: any = document.getElementsByClassName(id)[0]
        if (node && node.style) {
          node.style.display = 'table-row'
        }
      })
    } else {
      //把原始数据全部显示
      const originAry: any[] = []
      equipmentDetailList.map((item: any) => {
        originAry.push(item.deviceId)
      })

      originAry.forEach((id) => {
        const node: any = document.getElementsByClassName(id)[0]
        if (node && node.style) {
          node.style.display = 'table-row'
        }
      })
    }
  }, [equipmentDetailList, searchKey, taskEquipmentSearchList])

  //切换项目时重置
  const reset = useCallback(() => {
    setEquipmentList([])
    setEquipmentDetailAddList([])
    setSelectedAddKeys([])
    setSearchVal('')
    setSearchKey('')
    setShowModel(false)
  }, [])

  useImperativeHandle(
    ref,
    () => ({
      reset,
    }),
    [reset],
  )

  const equipmentRef = useRef<HTMLDivElement>(null)
  //稽查标准
  const standardsChange = useCallback(
    (record, v) => {
      const { deviceId } = record
      devicesList.forEach((item) => {
        if (item.deviceId === deviceId) {
          item.standardParentId = v[0]
          item.standardChildrenId = v[1]
        }
      })

      equipmentList.forEach((item) => {
        if (item.deviceId === deviceId) {
          item.standardParentId = v[0]
          item.standardChildrenId = v[1]
        }
      })

      setDevicesList([...devicesList])
      setEquipmentList([...equipmentList])
    },
    [devicesList, equipmentList],
  )
  const equipmentcolumns = useMemo(() => {
    return buildEquipmentcolumns({ standardsOptions, standardsChange })
  }, [standardsChange, standardsOptions])

  //给后端的数据
  useEffect(() => {
    changeDevices(devicesList)
  }, [devicesList, changeDevices])

  useEffect(() => {
    changeDevices(devicesList)
  }, [devicesList, changeDevices])

  useEffect(() => {
    const ary: any[] = []
    equipmentList.map((item) => {
      ary.push({
        deviceId: item.deviceId,
        standardParentId: item.standardParentId || undefined,
        standardChildrenId: item.standardChildrenId || undefined,
      })
    })
    setDevicesList([...ary])
  }, [equipmentList])

  //删除 列表去除该项 详情更新选择key
  const handleAction = useCallback(
    (type, record) => {
      if (type === 'delete') {
        //重置该项稽查标准
        const key = 'equipment-' + record.deviceId
        const abj = {}
        abj[key] = undefined
        form.setFieldsValue({ ...abj })

        equipmentList.forEach((item, idx) => {
          if (item.deviceId === record.deviceId) {
            equipmentList.splice(idx, 1)
            setEquipmentList([...equipmentList])
          }
        })

        setSelectedAddKeys([...equipmentList.map((item) => item.deviceId)])
      }
    },
    [equipmentList, form],
  )

  const [columns] = useColumn({
    _columns: equipmentcolumns,
    width: 65,
    actions: ['delete'],
    onClick: handleAction,
    fixed: 'right',
    hoverDelete: isEdit ? true : false,
  })

  //确定添加
  const onOk = useCallback(() => {
    setIsCheck(true)
    if (equipmentDetailAddList.length === 0) {
      return
    }
    equipmentDetailAddList.forEach((item) => {
      if (!equipmentList.some((e) => e.deviceId === item.deviceId)) {
        if (item.standardParentId || item.standardChildrenId) {
          delete item.standardParentId
          delete item.standardChildrenId
        }
        equipmentList.push(item)
      }
    })
    setEquipmentList([...equipmentList])

    setShowModel(false)
    setEquipmentDetailAddList([])
    setSearchVal('')
    setSearchKey('')
    setIsCheck(false)
  }, [equipmentDetailAddList, equipmentList])

  //取消
  const onCancel = useCallback(() => {
    setShowModel(false)
    setEquipmentDetailAddList([])
    setSearchVal('')
    setSearchKey('')
    setIsCheck(false)

    setSelectedAddKeys([...equipmentList.map((item) => item.deviceId)]) //已添加的禁用
  }, [equipmentList])

  //详情已选中改变
  const onEquipmentChange = useCallback((selectedRowKeys: any[], selectedRows: any[]) => {
    setEquipmentDetailAddList(selectedRows)
    setSelectedAddKeys(selectedRowKeys)
  }, [])

  const onGetCheckboxProps = useCallback(
    (record) => ({
      disabled: equipmentList.some((item) => item.deviceId === record.deviceId), //设置已添加的禁用
      name: record.name,
    }),
    [equipmentList],
  )
  //校验规则
  const validateEquipment = useCallback(() => {
    if (equipmentList.length === 0) {
      return Promise.reject(new Error('请添加巡更设备'))
    } else {
      return Promise.resolve()
    }
  }, [equipmentList])

  //编辑设置默认值
  useEffect(() => {
    if (defaultInfo && isEdit) {
      const list: any[] = []
      const keys: any[] = []
      defaultInfo.map((item: any) => {
        list.push({
          buildId: item.buildId,
          buildName: item.buildName,
          deviceId: item.deviceId,
          deviceName: item.deviceName,
          deviceStatus: item.deviceStatus,
          latitude: item.latitude,
          longitude: item.longitude,
          spaceName: item.spaceName,
          standardParentId: item.standardParentId,
          standardChildrenId: item.standardChildrenId,
        })

        keys.push(item.deviceId)
      })
      setEquipmentList([...list])

      defaultInfo.map((item: any) => {
        //设置该项稽查标准
        const key = 'equipment-' + item.deviceId
        const abj = {}
        abj[key] = [item.standardParentId.toString(), item.standardChildrenId.toString()]
        form.setFieldsValue({ ...abj })
      })

      setSelectedAddKeys([...keys])
      setEquipmentDetailAddList([...list])
    }
  }, [defaultInfo, form, isEdit])

  return (
    <div className="equipment" ref={equipmentRef}>
      <div style={{ display: projectId && equipmentList.length !== 0 ? 'block' : 'none' }}>
        <Table
          columns={columns}
          dataSource={equipmentList}
          rowKey={(record) => record.deviceId}
          pagination={false}
          order
        />
      </div>
      <Form.Item
        key={'22'}
        name={'equipmentList'}
        label={''}
        rules={[{ required: true, validator: validateEquipment, message: '请添加巡更设备' }]}
        className={equipmentList.length !== 0 ? 'hide' : ''}
      >
        <Button icon="add" onClick={() => setShowModel(true)} disabled={!projectId}>
          添加巡更设备
        </Button>
      </Form.Item>
      <Modal
        open={showModel}
        onOk={onOk}
        onCancel={onCancel}
        title={'设备详情'}
        width={830}
        styles={{
          body: {
            maxHeight: 650,
            overflow: 'auto',
          }
        }}
        className={'add-equipment-modal'}
      >
        <Search
          style={{ width: 248, marginBottom: '13px' }}
          placeholder={'设备名称/设备id'}
          onSearch={handleSearch}
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
        />
        {/* @ts-ignore */}
        <Table
          columns={equipmentDetailcolumns}
          dataSource={searchKey && taskEquipmentSearchList.length === 0 ? [] : equipmentDetailList}
          rowKey={(record) => record.deviceId}
          pagination={false}
          scrollY={320}
          loading={loading}
          rowSelection={{
            type: 'checkbox',
            onChange: onEquipmentChange,
            getCheckboxProps: onGetCheckboxProps,
            hideSelectAll: true,
            selectedRowKeys: selectedAddKeys,
          }}
          rowClassName={(record: any) => {
            return [
              record.deviceId,
              'equipmentTab',
              { disabled: equipmentList.some((item) => item.deviceId === record.deviceId) },
            ]
          }}
        />
        {equipmentDetailAddList.length === 0 && isCheck && (
          <div className={'error'}>请选择设备</div>
        )}
      </Modal>
    </div>
  )
}
export default forwardRef(Equipment)
