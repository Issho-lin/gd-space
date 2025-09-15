export const initOutline = () => {
  const headingElements: any[] = []
  Array.from(document.getElementById('preview')?.children as any).forEach((item: any) => {
    if (item.tagName.length === 2 && item.tagName !== 'HR' && item.tagName.indexOf('H') === 0) {
      headingElements.push(item)
    }
  })

  // let toc: any[] = []
  const scrollBox = document.querySelector('#preview-scroll') as HTMLDivElement
  const outlineElements = document.querySelector('#outline')
  scrollBox?.addEventListener('scroll', () => {
    // console.log('scroll')
    const scrollTop = scrollBox.scrollTop
    // toc = []
    headingElements.forEach((item) => {
      if (item.offsetTop - scrollTop === 87) {
        console.log(item)
        const id = item.getAttribute('id')
        const anchor = outlineElements?.querySelector(`[data-target-id=${id}]`)
        console.log(anchor)
      }
      // toc.push({
      //   id: item.id,
      //   offsetTop: item.offsetTop,
      // })
    })

    // const currentElement = document.querySelector('.vditor-outline__item--current')
    // for (let i = 0, iMax = toc.length; i < iMax; i++) {
    //   if (toc[i].offsetTop - scrollTop === 87) {
    //     if (currentElement) {
    //       currentElement.classList.remove('vditor-outline__item--current')
    //     }
    //     const index = i > 0 ? i - 1 : 0
    //     document
    //       .querySelector('span[data-target-id="' + toc[index].id + '"]')
    //       ?.classList.add('vditor-outline__item--current')
    //     break
    //   }
    // }
  })

  // console.log(headingElements)
}
// fetch('markdown/zh_CN.md')
//   .then((response) => response.text())
//   .then((markdown) => {
//     Vditor.preview(document.getElementById('preview'), markdown, {
//       speech: {
//         enable: true,
//       },
//       anchor: 1,
//       after() {
//         if (window.innerWidth <= 768) {
//           return
//         }
//         const outlineElement = document.getElementById('outline')
//         Vditor.outlineRender(document.getElementById('preview'), outlineElement)
//         if (outlineElement.innerText.trim() !== '') {
//           outlineElement.style.display = 'block'
//           initOutline()
//         }
//       },
//     })
//   })
