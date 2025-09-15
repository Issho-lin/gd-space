/*
 * @Author: linqibin
 * @Date: 2022-03-30 11:38:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 14:45:46
 * @Description: 项目选择
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Dropdown, Menu } from 'antd'
import Cache from '@/utils/cache'
import { TdWithCopy } from '@/components'
import cx from 'classnames'
import styles from './project.module.less'

const ProjectSelect: React.FC<{
  onChange?: (project: OptionsType) => void
  style?: React.CSSProperties
  className?: string
}> = ({ onChange, style, className }) => {
  const { useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()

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
    fetchShowManufacture()
  }, [fetchShowManufacture])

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
    console.log(curProject)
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
        <span className={styles['cur-name-span']}>
          <TdWithCopy placement="top">{curProject?.label}</TdWithCopy>
        </span>
      </h3>
    </Dropdown>
  )
}
export default ProjectSelect
