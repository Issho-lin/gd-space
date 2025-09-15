/*
 * @Author: linqibin
 * @Date: 2022-03-09 08:43:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-18 14:47:24
 * @Description: 带预览功能的图片
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Component } from 'react'
import { Icon } from '@/components'
import { Image } from 'antd'
import imgError from '@/assets/img/svg/img-error.svg'
import cx from 'classnames'
import styles from './preview.module.less'
import type { ReactNode } from 'react'

type MTP = {
  visible: boolean
  onCancel?: () => void
  src?: string
  zIndex?: number
  getContainer?: () => HTMLElement
}

export class PreviewImgModal extends Component<MTP> {
  render(): ReactNode {
    return (
      // <Modal
      //   visible={this.props.visible}
      //   closable={false}
      //   maskClosable
      //   footer={null}
      //   onCancel={this.props.onCancel}
      //   className="preview-img-modal"
      //   centered
      //   zIndex={this.props.zIndex}
      //   width="auto"
      //   getContainer={this.props.getContainer}
      // >
      //   {this.props.src && <img className={styles['big-img']} src={this.props.src} alt="" />}
      //   <div className="tip">点击空白处关闭</div>
      // </Modal>
      <Image
        style={{ display: 'none' }}
        src={this.props.src}
        preview={{
          visible: this.props.visible,
          src: this.props.src,
          onVisibleChange: () => {
            this.props.onCancel?.()
          },
        }}
      />
    )
  }
}

type P = {
  src: string
  width?: number | string
  height?: number | string
  objectFit?: 'cover' | 'contain' | 'fill'
  mask?: boolean
  zoom?: boolean
  zIndex?: number
  borderRadius?: string
  getContainer?: () => HTMLElement
  style?: React.CSSProperties
}
type S = {
  visible: boolean
  error: boolean
}
class PreviewImg extends Component<P, S> {
  state: Readonly<S> = {
    visible: false,
    error: false,
  }
  componentDidUpdate(preProps: P) {
    if (preProps.src !== this.props.src) {
      this.setState({ error: false })
    }
  }
  render(): ReactNode {
    const {
      width = 102,
      height = 68,
      objectFit = 'cover',
      mask = true,
      borderRadius = 6,
      style,
      src,
    } = this.props
    return (
      <div className={styles['preview-img']} style={{ width, height, borderRadius, ...style }}>
        <img
          className={cx(styles.img, { [styles.error]: this.state.error })}
          src={this.state.error ? imgError : src}
          alt=""
          style={{ objectFit, borderRadius }}
          onClick={() => {
            if (!mask && src && !this.state.error) {
              this.setState({ visible: true })
            }
          }}
          onError={() => {
            this.setState({ error: true })
          }}
        />
        {!this.state.error && mask && (
          <div className={styles.mask} style={{ borderRadius }}>
            <Icon
              name="preview"
              title="预览"
              color="#ffffff"
              size={20}
              onClick={() => {
                this.setState({ visible: true })
              }}
            />
          </div>
        )}
        {this.props.zoom && (
          <div className={styles.zoom}>
            <Icon name="zoom" size={16} color="#E6E6E6" />
          </div>
        )}
        {!!this.props.src && (
          <PreviewImgModal
            visible={this.state.visible}
            onCancel={() => this.setState({ visible: false })}
            src={this.props.src}
            zIndex={this.props.zIndex}
            getContainer={this.props.getContainer}
          />
        )}
      </div>
    )
  }
}

export default PreviewImg
