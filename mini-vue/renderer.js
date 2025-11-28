function h(tag, props, children) {
  return {
    tag,
    props,
    children
  }
}

function mount(vnode, container) {
  // 创建原生dom
  let el = vnode.el = document.createElement(vnode.tag)
  // 设置属性
  if(vnode.props) {
    for(const key in vnode.props) {
      const value = vnode.props[key]
      if(key.startsWith('on')) {
        el.addEventListener(key.slice(2).toLowerCase(), value)
      } else {
        el.setAttribute(key, value)
      }
    }
  }
  // 设置文本内容
  if(!Array.isArray(vnode.children)) {
    el.textContent = vnode.children
  } else {
    vnode.children.forEach(v => {
      mount(v, el)
    })
  }
  container.appendChild(el)
}

// diff
function patch(n1, n2) {
  if(n1.tag !== n2.tag) {
    const n1ParentEl = n1.el.parentElement
    n1ParentEl.removeChild(n1.el)
    mount(n2, n1ParentEl)
  } else {
    const el = n2.el = n1.el
    // 更新props
    for(const key in n1.props) {
      const oldValue = n1.props[key]
      const newValue = n2.props[key]
      if(oldValue !== newValue) {
        if(key.startsWith('on')) {
          el.addEventListener(key.slice(2).toLowerCase(), newValue)
        } else {
          el.setAttribute(key, newValue)
        }
      }
    }
    // 移除旧的props
    for(const key in n1.props) {
      if(!(key in n2.props)) {
        const oldValue = n1.props[key]
        if(key.startsWith('on')) {
          el.removeEventListener(key.slice(2).toLowerCase(), oldValue)
        } else {
          el.removeAttribute(key)
        }
      }
    }
  }
} 