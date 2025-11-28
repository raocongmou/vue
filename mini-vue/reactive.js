class Dep {
  constructor() {
    this.subscribers = new Set()
  }

  depend() {
    if(activeEffect) {
      this.subscribers.add(activeEffect)
    }
  }

  notify() {
    this.subscribers.forEach(effect => {
      effect()
    })
  }
}

const dep = new Dep()

const reactive = (raw) => {
  Object.keys(raw).forEach(key => {
    Object.defineProperty(raw, key, {
      get() {},
      set(newVal) {}
    })
  })
}

const info = reactive({
  name: 'rao',
  age: 19
})

const changeName = () => {
  console.log("info.name", info.name);
}
const changeAge = watchEffect(() => {
  console.log("info.age", info.age);
})

info.name = 'wang'

info.age++

dep.notify()


