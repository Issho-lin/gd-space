/* eslint-disable indent */
import './basicTooltip.less'

// box-container
function genWrapper(str: string, version: number) {
  const html = `<div class="ec-tooltip-wrapper version_${version}">${str}</div>`
  return html
}

// title
function genTitle(title: string) {
  const html = `<div class="ec-tooltip-title">${title}</div>`
  return html
}

// item
type itemInfo = {
  pointColor?: string
  label: string
  value: string
  unit?: string
}

function genItemHtml(item: itemInfo) {
  const html = `<div class="ec-tooltip-label-wrapper">
  <span class="ec-tooltip-label">
  <span class="ec-tooltip-point" style="background-color:${
    item.pointColor || 'transparent'
  };display:${item.pointColor ? 'inline-block' : 'none'};"></span>${item.label}${
    item.value !== undefined ? '：' : ''
  }</span>
  <span class="ec-tooltip-text">${
    item.value !== undefined ? `${item.value}` : ''
  }<span class="unit">${item.unit || ''}</span></span>
  </div>`
  return html
}

// arrow-down
function genArrowDown() {
  const html = '<div class="ec-tooltip-arrow-down"></div>'
  return html
}

type mainType = {
  title?: string
  items: any[]
  version?: number
}
export function genHtml({ title, items, version = 1 }: mainType) {
  let html = ''
  const arrowDownHtml = genArrowDown()
  const itemsHtml = items.map((item) => {
    return genItemHtml(item)
  })
  if (title) {
    const titleHtml = genTitle(title)
    html = genWrapper(`${titleHtml}${itemsHtml.join('')}${arrowDownHtml}`, version)
  } else {
    html = genWrapper(`${itemsHtml.join('')}${arrowDownHtml}`, version)
  }

  return html
}
