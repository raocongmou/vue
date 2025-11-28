const fs = require('fs')
const execa = require('execa')

const dirs = fs.readdirSync('packages')
.filter(p => {
  if(!fs.statSync(`packages/${p}`).isDirectory()) {
    return false
  } else {
    return true
  }
})

console.log("dirs: ", dirs);