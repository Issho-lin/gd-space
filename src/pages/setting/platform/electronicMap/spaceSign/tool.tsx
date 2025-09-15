import { Icon } from '@/components'
import cx from 'classnames'
import styles from './tool.module.less'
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
  showOpt?: boolean
  children?: React.ReactNode
}

const Tool: React.FC<IProps> = ({
  onZoom,
  zoom,
  onCanMove,
  onUndo,
  canUndo,
  onRedo,
  canRedo,
  showOpt = false,
  children,
}) => {
  const { t } = useTranslation('platform')
  return (
    <div className={styles.tools}>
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
        {children}
      </div>
    </div>
  )
}
export default Tool
