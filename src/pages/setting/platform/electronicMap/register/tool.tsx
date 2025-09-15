import { Icon } from '@/components'
import cx from 'classnames'
import styles from './tool.module.less'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useImperativeHandle, useState } from 'react'
import React from 'react'
import { Tooltip } from 'antd'
import { useTranslation } from 'react-i18next'
interface IProps {
  onZoom?: (zoomType: number) => void
  zoom?: number
  onCanMove?: () => void
  onUndo?: () => void
  canUndo?: boolean
  onRedo?: () => void
  canRedo?: boolean
  onSelect?: (activeMap: Set<string>) => void
  showOpt?: boolean
}
export interface IRef {
  refresh?: (sid: string) => void
}
const Tool: React.ForwardRefRenderFunction<IRef, IProps> = (
  { onZoom, zoom, onCanMove, onUndo, canUndo, onRedo, canRedo, onSelect, showOpt = false },
  ref,
) => {
  const { t } = useTranslation('platform')
  const { useFetchProductSubCategoryOptionsApi } = useApi('Common')
  const { fetchProductSubCategoryOptions, subCategoryOptions } =
    useFetchProductSubCategoryOptionsApi()
  useEffect(() => {
    fetchProductSubCategoryOptions()
  }, [fetchProductSubCategoryOptions])
  const [activeMap, setActiveMap] = useState<Set<string>>(new Set())
  useEffect(() => {
    if (subCategoryOptions.length) {
      setActiveMap(new Set(subCategoryOptions.map((item) => item.code as string)))
    }
  }, [subCategoryOptions])
  const onClick = (code: string) => {
    if (activeMap.has(code)) {
      setActiveMap((pre) => {
        pre.delete(code)
        return new Set(pre)
      })
    } else {
      setActiveMap((pre) => {
        pre.add(code)
        return new Set(pre)
      })
    }
  }
  const onCheckAll = () => {
    if (activeMap.size < subCategoryOptions.length) {
      setActiveMap(new Set(subCategoryOptions.map((item) => item.code as string)))
    } else {
      setActiveMap(new Set())
    }
  }
  const refresh = useCallback(
    (sid: string) => {
      if (!activeMap.has(sid)) {
        setActiveMap((pre) => {
          pre.add(sid)
          return new Set(pre)
        })
      }
    },
    [activeMap],
  )
  useEffect(() => {
    onSelect?.(activeMap)
  }, [activeMap, onSelect])
  useImperativeHandle(ref, () => ({
    refresh,
  }))
  return (
    <div className={styles.tools}>
      <div className={styles.tools_top}>
        {subCategoryOptions.length > 0 && (
          <ul className={styles.list}>
            <Tooltip trigger={['hover']} title={t('$全选$')} placement="left">
              <li className={styles.item} onClick={onCheckAll}>
                <Icon
                  name="quanxuan"
                  size={16}
                  color={activeMap.size === subCategoryOptions.length ? '#ffffff' : '#999999'}
                />
              </li>
            </Tooltip>
            {subCategoryOptions.map((item) => (
              <Tooltip key={item.value} trigger={['hover']} title={item.label} placement="left">
                <li
                  // title={item.label}
                  className={styles.item}
                  onClick={() => onClick(item.code as string)}
                >
                  <Icon
                    name={item.code as string}
                    size={16}
                    color={activeMap.has(item.code as string) ? '#ffffff' : '#999999'}
                  />
                </li>
              </Tooltip>
            ))}
          </ul>
        )}
      </div>
      <div className={styles.tools_btm}>
        <Tooltip title={t('$放大$')} trigger={['hover']} placement="left">
          <span>
            <Icon
              name="add"
              color="#ffffff"
              size={16}
              onClick={() => onZoom?.(1)}
              className={cx({
                [styles.disabled]: zoom === 2,
              })}
            />
          </span>
        </Tooltip>
        <Tooltip title={t('$缩小$')} trigger={['hover']} placement="left">
          <span>
            <Icon
              name="minus"
              color="#ffffff"
              size={16}
              onClick={() => onZoom?.(0)}
              className={cx({
                [styles.disabled]: zoom === 0.5,
              })}
            />
          </span>
        </Tooltip>
        {showOpt && (
          <>
            <Tooltip title={t('$移动$')} trigger={['hover']} placement="left">
              <span>
                <Icon name="move" color="#ffffff" size={16} onClick={onCanMove} />
              </span>
            </Tooltip>
            <Tooltip title={t('$撤回$')} trigger={['hover']} placement="left">
              <span>
                <Icon
                  name="undo"
                  color="#ffffff"
                  size={16}
                  onClick={onUndo}
                  className={cx({
                    [styles.disabled]: !canUndo,
                  })}
                />
              </span>
            </Tooltip>
            <Tooltip title={t('$恢复$')} trigger={['hover']} placement="left">
              <span>
                <Icon
                  name="redo"
                  color="#ffffff"
                  size={16}
                  onClick={onRedo}
                  className={cx({
                    [styles.disabled]: !canRedo,
                  })}
                />
              </span>
            </Tooltip>
          </>
        )}
      </div>
    </div>
  )
}
export default React.forwardRef(Tool)
