/*
 * @Author: linqibin
 * @Date: 2022-03-30 11:38:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 14:25:49
 * @Description: 项目选择
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Dropdown, Menu, message } from 'antd'
import Cache from '@/utils/cache'
import cx from 'classnames'
import styles from './project.module.less'
// import { Icon } from '@/components'

const ProjectSelect: React.FC<{
  onChange?: (project: OptionsType) => void
  style?: React.CSSProperties
  className?: string
  isEdit?: boolean
}> = ({ onChange, style, className, isEdit = false }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [curProject, setCurProject] = useState<OptionsType>()

  const onClick = useCallback(
    (item) => {
      if (item.value === curProject?.value) {
        return
      }
      if (isEdit) {
        message.info('请先保存画布！')
        return
      }
      setCurProject(item)
      Cache.set('selectedCache_building_project', item)
    },
    [curProject?.value, isEdit],
  )

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!projectOptions?.length) {
      return
    }
    const cacheProject = Cache.get('selectedCache_building_project')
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
    onChange?.(curProject)
  }, [curProject, onChange])

  if (!projectOptions?.length) {
    return null
  }

  return (
    <Dropdown
      trigger={['click']}
      overlay={
        <Menu className="project-menu">
          {projectOptions.map((item) => (
            <Menu.Item key={item.value} onClick={() => onClick(item)}>
              {item.label}
            </Menu.Item>
          ))}
        </Menu>
      }
    >
      <h3 className={cx(styles['cur-name'], className)} style={style}>
        {/* <Icon className={styles.icon} type="house" color="#8697b9" size={16}/> */}
        <span className={styles['cur-name-span']} title={curProject?.label}>
          {curProject?.label}
        </span>
      </h3>
    </Dropdown>
  )
}
export default ProjectSelect
