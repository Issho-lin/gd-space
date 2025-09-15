/*
 * @Author: liuyue
 * @Date: 2022-04-08 12:08:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-19 17:49:01
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Checkbox } from 'antd'
import { Search, Form } from '@/components'
import { useCallback, useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react'
import cx from 'classnames'
import { useApi } from '@/hooks'

const Executive: React.ForwardRefRenderFunction<
  any,
  {
    projectItem: any
    changePersonList: (v: any) => void
    defaultInfo?: any
    isEdit?: boolean
  }
> = ({ projectItem, changePersonList, defaultInfo, isEdit }, ref) => {
  const [executivePepole, setExecutivePepole] = useState<any[]>([])
  const [executivePepoleOption, setExecutivePepoleOption] = useState([
    { label: '', value: '', mobile: '', checked: false },
  ])

  const [showModel, setShowModel] = useState(false)
  const [searchKey, setSearchKey] = useState('')
  const [searchVal, setSearchVal] = useState('')

  // const { useTaskEmployeeAPi } = useApi('SecurityTask')
  // const { taskEmployeeList, fetchTaskEmployeeList } = useTaskEmployeeAPi()

  const { useProjectEmployeeListAPi } = useApi('Project')
  const { fetchProjectEmployeeList, projectAuthList } = useProjectEmployeeListAPi()

  //切换项目时重置
  const reset = useCallback(() => {
    setExecutivePepole([])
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

  //获取执行可选list
  // useEffect(() => {
  //   if (projectItem?.id) {
  //     fetchTaskEmployeeList({ projectId: projectItem.id, searchKey })
  //   }
  // }, [fetchTaskEmployeeList, projectItem?.id, searchKey])

  useEffect(() => {
    console.log(projectItem, 'projectItem')

    if (!projectItem) {
      return
    }
    fetchProjectEmployeeList({
      projectId: projectItem.id,
      orgId: projectItem.orgId,
      tenantId: projectItem.tenantId,
      type: 1,
    })
  }, [fetchProjectEmployeeList, projectItem])

  useEffect(() => {
    const checkedList: any[] = []
    executivePepole.forEach((item) => {
      if (item && item.value) {
        checkedList.push(item.value)
      }
    })

    const ary: any[] = []
    projectAuthList.forEach((item) => {
      const obj = {
        label: item.employeeName,
        value: item.userId,
        mobile: item.mobile,
        checked: checkedList.includes(item.userId),
      }
      ary.push(obj)
    })

    setExecutivePepoleOption([...ary])
  }, [executivePepole, searchKey, projectAuthList])

  //选中改变
  const onExecutiveChange = useCallback(
    (e) => {
      executivePepoleOption.filter((item) => item.value === e.target.value)[0].checked =
        !executivePepoleOption.filter((item) => item.value === e.target.value)[0].checked

      setExecutivePepoleOption([...executivePepoleOption])

      const ary = executivePepoleOption.filter((item) => {
        return item.value === e.target.value
      })
      if (e.target.checked) {
        setExecutivePepole([...executivePepole, ...ary])
      } else {
        executivePepole.forEach((item, idx) => {
          if (item.value === e.target.value) {
            executivePepole.splice(idx, 1)
            setExecutivePepole([...executivePepole])
          }
        })
      }
    },
    [executivePepole, executivePepoleOption],
  )

  //删除
  const onClose = useCallback(
    (v) => {
      const unChecked = executivePepoleOption.filter((item) => item.value === v)[0]
      if (unChecked) {
        unChecked.checked = false
      }
      setExecutivePepoleOption([...executivePepoleOption])

      executivePepole.forEach((item, idx) => {
        if (item.value === v) {
          executivePepole.splice(idx, 1)
          setExecutivePepole([...executivePepole])
        }
      })
    },
    [executivePepole, executivePepoleOption],
  )

  //鼠标点击空白处关闭
  const executiveRef = useRef<HTMLDivElement>(null)
  const hideAddShow = useCallback(
    (event) => {
      const path = event.path || (event.composedPath && event.composedPath()) // FireFox和Safari兼容event.path

      if (
        ![
          path[0],
          path[1],
          path[2],
          path[3],
          path[4],
          path[5],
          path[6],
          path[7],
          path[8],
          path[9],
          path[10],
          path[11],
          path[12],
          path[13],
        ].includes(executiveRef.current) ||
        (path[0].className === 'executive_item' && showModel)
      ) {
        setShowModel(false)
        setSearchVal('')
        setSearchKey('')
      }
    },
    [showModel],
  )

  useEffect(() => {
    document.addEventListener('click', hideAddShow)
    return () => {
      document.removeEventListener('click', hideAddShow)
    }
  }, [hideAddShow])

  //搜索
  const handleSearch = useCallback((val) => {
    setSearchKey(val)
    setSearchVal(val)
  }, [])

  //打开添加弹窗
  const onAddShow = useCallback(() => {
    if (projectItem?.id) {
      setShowModel(!showModel)
      setSearchVal('')
      setSearchKey('')
    }
  }, [projectItem?.id, showModel])

  //校验规则
  const validateExecutive = useCallback(() => {
    if (executivePepole.length === 0) {
      return Promise.reject(new Error('请添加任务执行人员'))
    } else {
      return Promise.resolve()
    }
  }, [executivePepole])

  //传给后端数据
  useEffect(() => {
    const ary: any[] = []
    executivePepole.map((item) => {
      ary.push({ userId: item.value, userName: item.label, userMobile: item.mobile })
    })
    changePersonList([...ary])
  }, [changePersonList, executivePepole])

  //编辑设置默认值
  useEffect(() => {
    if (defaultInfo && isEdit) {
      const ary: any[] = []
      defaultInfo.forEach((item: any) => {
        const obj = {
          label: item.userName,
          value: item.userId,
          mobile: item.userMobile,
          checked: true,
        }
        ary.push(obj)
      })

      setExecutivePepole([...ary])
    }
  }, [defaultInfo, isEdit])

  return (
    <div className="executive" ref={executiveRef}>
      <Form.Item
        key={'18'}
        name={'executivePepole'}
        label={''}
        rules={[{ required: true, validator: validateExecutive, message: '请添加任务执行人员' }]}
        className={executivePepole.length !== 0 ? 'hide' : ''}
      >
        <div className="executivePepole">
          {executivePepole?.map((item) => {
            return (
              <div key={item.value} className="executive_item">
                {item.label}
                <span className="close" onClick={() => onClose(item.value)}>
                  x
                </span>
              </div>
            )
          })}
          <span
            onClick={onAddShow}
            className={cx('executiveAdd', !projectItem?.id ? 'disabled' : '')}
          >
            +
          </span>
        </div>
      </Form.Item>
      <div className="addModel" style={{ display: showModel ? 'block' : 'none' }}>
        <div className="title">请选择你要添加的执行人</div>
        <div className="checkList">
          {executivePepoleOption.map((item) => {
            return (
              <Checkbox
                checked={item.checked}
                value={item.value}
                key={item.value}
                onChange={onExecutiveChange}
                style={{ display: !searchKey || item.label.includes(searchKey) ? 'flex' : 'none' }}
              >
                {item.label}
              </Checkbox>
            )
          })}
        </div>
        <Search
          style={{ width: 248, marginBottom: '13px' }}
          placeholder={'搜索姓名'}
          onSearch={handleSearch}
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
        />
      </div>
    </div>
  )
}
export default forwardRef(Executive)
