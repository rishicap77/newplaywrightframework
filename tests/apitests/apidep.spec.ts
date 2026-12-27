
import { log } from 'node:console';
import {test,expect} from '../../src/fixtures/apifixture'

let authtoken={Authorization:`Bearer ${process.env.TOKEN!}`}
let userid:number;
test.describe.serial('api tests',()=>{


test('get all users',async({apihelper})=>{
    let response=await apihelper.get('/public/v2/users',authtoken);
    console.log(response.body);
    expect(response.status).toBe(200)
})

let userdata={
     name: 'joy simon 2',
    email: `joysimon2${Date.now()}@yopmail.com`,
    gender: 'male',
    status: 'active'
}

test('create the user',async({apihelper})=>{
let response=await apihelper.post('/public/v2/users',userdata,authtoken);
console.log(response.body);
expect(response.status).toBe(201)
userid=response.body.id;
})

let updatebody={
     name: `joy${Date.now()}`,
     gender: 'female',
    status: 'inactive'
}
test('update the user',async({apihelper})=>{
let response=await apihelper.put(`/public/v2/users/${userid}`,updatebody,authtoken);
console.log(response.body)
expect(response.body.name).toBe(updatebody.name)
})

test('remove the user',async({apihelper})=>{
let response=await apihelper.del(`/public/v2/users/${userid}`,authtoken)
expect(response.status).toBe(204);

})
})