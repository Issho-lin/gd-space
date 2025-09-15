/*
 * @Author: linqibin
 * @Date: 2022-03-30 11:38:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-14 09:01:10
 * @Description: 项目选择
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Dropdown, Menu } from 'antd'
import Cache from '@/utils/cache'
import styles from './project.module.less'

const ProjectSelect: React.FC<{
  onChange?: (project: OptionsType, isInit: boolean) => void
}> = ({ onChange }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [curProject, setCurProject] = useState<OptionsType>()

  const init = useRef(true)

  const onClick = useCallback((item) => {
    console.log(item)
    setCurProject(item)
    Cache.set('selectedCache-securityMonitorScreen', item)
  }, [])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!projectOptions?.length) {
      return
    }
    const cacheProject = Cache.get('selectedCache-securityMonitorScreen')
    if (cacheProject) {
      setCurProject(cacheProject)
    } else {
      setCurProject(projectOptions[0])
    }
  }, [projectOptions])

  useEffect(() => {
    if (!curProject) {
      return
    }
    onChange?.(curProject, init.current)
    init.current = false
  }, [curProject, onChange])

  if (!projectOptions?.length) {
    return null
  }

  return (
    <Dropdown
      trigger={['click']}
      dropdownRender={() => (
        <Menu className="project-menu">
          {projectOptions.map((item) => (
            <Menu.Item key={item.value} onClick={() => onClick(item)}>
              {item.label}
            </Menu.Item>
          ))}
        </Menu>
      )}
    >
      <h3 className={styles['cur-name']} title={curProject?.label}>
        {curProject?.label}
      </h3>
    </Dropdown>
  )
}
export default ProjectSelect
