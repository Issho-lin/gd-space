/*
 * @Author: linqibin
 * @Date: 2022-03-30 11:38:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-28 10:49:49
 * @Description: 项目选择
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Dropdown } from 'antd'
import Cache from '@/utils/cache'
import cx from 'classnames'
import styles from './project.module.less'
import Icon from '../icon'
import { useProjectStore } from '@store/projects'
// import { Icon } from '@/components'

const ProjectSelect: React.FC<{
  onChange?: (project: OptionsType) => void
  style?: React.CSSProperties
  className?: string
}> = ({ onChange, style, className }) => {
  const projectOptions = useProjectStore((state) => state.projectList)

  const [curProject, setCurProject] = useState<OptionsType>()

  const onClick = useCallback(
    (item) => {
      if (item.value === curProject?.value) {
        return
      }
      setCurProject(item)
      Cache.set('selectedCache-buildingHouse', item)
    },
    [curProject?.value],
  )

  useEffect(() => {
    if (!projectOptions?.length) {
      return
    }
    const cacheProject = Cache.get('selectedCache-buildingHouse')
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
      // overlay={
      //   <Menu className="project-menu">
      //     {projectOptions.map((item) => (
      //       <Menu.Item key={item.value} onClick={() => onClick(item)}>
      //         {item.label}
      //       </Menu.Item>
      //     ))}
      //   </Menu>
      // }
      menu={{
        items: projectOptions.map((item) => ({
          key: item.value,
          label: item.label,
          onClick: () => onClick(item),
        })),
        className: 'project-menu',
      }}
    >
      <h3 className={cx(styles['cur-name'], className)} style={style}>
        <Icon className={styles.icon} name="project1" color="#8697b9" size={18} />
        <span className={styles['cur-name-span']} title={curProject?.label}>
          {curProject?.label}
        </span>
      </h3>
    </Dropdown>
  )
}
export default ProjectSelect
