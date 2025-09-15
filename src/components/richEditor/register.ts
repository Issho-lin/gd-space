/*
 * @Author: linqibin
 * @Date: 2024-06-25 16:36:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 18:02:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { IDomEditor } from '@wangeditor/editor'
import { Boot } from '@wangeditor/editor'
import { renderCustomVideoConf } from './render-elem'
import { customVideoToHtmlConf } from './elem-html'
import { parseCustomVideoHtmlConf } from './parse-elem-html'
import withCustomVideo from './plugin'

// import EditSizeMenu from './EditSizeMenu'

export function registerCustomNode() {
  Boot.registerRenderElem(renderCustomVideoConf as any)
  Boot.registerElemToHtml(customVideoToHtmlConf)
  Boot.registerParseElemHtml(parseCustomVideoHtmlConf)
  Boot.registerPlugin(withCustomVideo)
}

export function registerMenu(editor: IDomEditor, toolbarConfig: Partial<IToolbarConfig>) {
  const allRegisterMenu = editor.getAllMenuKeys() // 获取所有已注册的菜单
  console.log(allRegisterMenu, toolbarConfig)
  //   let keys = []
  //   for (let item of MenusList) {
  //     if (allRegisterMenu.indexOf(item.key) < 0) {
  //       // 如果未注册，则注册
  //       const menuObj = {
  //         key: item.key,
  //         factory() {
  //           return new item.class()
  //         },
  //       }
  //       if (item.key === 'AudioMenu') {
  //         // 如果是音频菜单
  //         const editorAudioSizeMenuConf = {
  //           // 先注册修改尺寸的modalMenu菜单
  //           key: 'editAudioSize', // 任意命名，但需要跟9.4中用到的保存一致
  //           factory() {
  //             return new EditSizeMenu() // 这个就是9.2中提到的方法
  //           },
  //         }
  //         const module: Partial<IModuleConf> = {
  //           menus: [menuObj, editorAudioSizeMenuConf],
  //         }
  //         Boot.registerModule(module) // 这里的注册方法跟普通的不太一样，注意
  //       } else {
  //         Boot.registerMenu(menuObj)
  //       }
  //     }
  //     keys.push(item.key)
  //   }
  // //   @ts-ignore
  //   toolbarConfig.insertKeys = {
  //     index: MenusList[0].index,
  //     keys: keys,
  //   }
}
