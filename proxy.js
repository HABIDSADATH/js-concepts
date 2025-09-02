
const user = {
  name:"Habid",
  age:22
}

const proxyUser = new Proxy(user,{
  get(target,property){
    console.log(`Trying to access ${property}`)
    return target[property]
  }
})

console.log(user.age)