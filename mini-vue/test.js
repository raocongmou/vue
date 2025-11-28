const origin = {}

const obj = new Proxy(origin, {
  get(target, p, receiver) {
    return '10'
  },
  has(target, p) {
    console.log("target", target);
    console.log("p", p);
    return target
  },
  ownKeys(target) {
  },
  
})

const a = "_ddddd"

const map = new Map([[1, 2], [2, 3], [3, 4]])

const person = {
  name: 'rao',
  do: function () {
    console.log('姓氏：' + this.first_name + '名字：' + this.name);
  }
}
console.log(Object.entries(person));
// object转map
const map1 = new Map(Object.entries(person))
console.log('map1', map1);
// Object.create() 静态方法以一个现有对象作为原型，创建一个新对象。
const me = Object.create(person)

me.first_name = '王'
person.do()
me.do()