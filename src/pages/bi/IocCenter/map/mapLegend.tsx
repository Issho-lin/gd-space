/*
 * @Author: liuyue
 * @Date:  2022-06-16 09:42:28
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-27 17:11:17
 * @Description:  图例
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import styles from './index.vw.module.less'
import cx from 'classnames'
import { Tooltip } from 'antd'
import { Icon } from '@/components'

const MapLegend: React.FC<{
  mapLegend: any[]
  legendActive: any[]
  type: number
  mapLegendChange: (i: any) => void
  curOrg: any
}> = ({ mapLegend, legendActive, type, mapLegendChange, curOrg }) => {
  const [fold, setFold] = useState(true)

  const handleLegendUnFold = useCallback((flag) => {
    setFold(!flag)
  }, [])

  useEffect(() => {
    setFold(true)
  }, [curOrg])

  const [open, setOpen] = useState(false)
  const [hoverCode, setHoverCode] = useState<any>(undefined)

  return (
    <div>
      {mapLegend.length !== 0 && (
        <div
          className={cx(styles.maplegend, fold ? styles.fold : styles.unFold)}
          style={{ display: type === 0 ? 'block' : 'none' }}
        >
          {mapLegend.map((item: any) => {
            return (
              <Tooltip
                placement="top"
                title={item.title}
                key={item.code}
                visible={hoverCode === item.code && open && item.title}
              >
                <div
                  className={styles.mapLegendItem}
                  onMouseEnter={() => {
                    setOpen(true)
                    setHoverCode(item.code)
                  }}
                  onMouseLeave={() => {
                    setOpen(false)
                    setHoverCode(undefined)
                  }}
                >
                  <Icon
                    size={30}
                    name={item.code}
                    color={legendActive.includes(item.code) ? '#edeff3' : '#4e5e87'}
                    onClick={() => mapLegendChange(item)}
                  />
                </div>
              </Tooltip>
            )
          })}

          {mapLegend.length > 6 && (
            <div
              className={fold ? cx(styles.mapLegendFold) : cx(styles.unFold, styles.mapLegendFold)}
              onClick={() => handleLegendUnFold(fold)}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default MapLegend
