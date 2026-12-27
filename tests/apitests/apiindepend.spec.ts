import {test,expect} from '../../src/fixtures/apifixture'

let authtoken={
    Authorization:`Bearer ${process.env.TOKEN!}`
}


async function createuser(apihelper:any){
    let userdata={
     name: 'joy simon 2',
    email: `joysimon2${Date.now()}@yopmail.com`,
    gender: 'male',
    status: 'active'
}
    let response=await apihelper.post('/public/v2/users',userdata,authtoken);
    console.log(response.body);
    expect(response.status).toBe(201);
    return response.body;
}

test('create and get the user',async({apihelper})=>{
let response=await createuser(apihelper);
let id=response.id;
 
let newresponse=await apihelper.get(`/public/v2/users/${id}`,authtoken);
console.log(newresponse.body)
expect(newresponse.status).toBe(200)
expect(newresponse.body.name).toBe(response.name)
})

test('update the user and verify',async({apihelper})=>{
    let userresponse=await createuser(apihelper);

    let updatebody={
    gender: 'female',
    status: 'inactive'
}
    let updatedresponse=await apihelper.put(`/public/v2/users/${userresponse.id}`,updatebody,authtoken);
    console.log(updatedresponse.body)
    expect(updatedresponse.body.status).toBe(updatebody.status)
    
    let getresponse=await apihelper.get(`/public/v2/users/${userresponse.id}`,authtoken);
    expect(getresponse.body.gender).toBe(updatebody.gender)
})

test('delete the user',async({apihelper})=>{
let userresponse=await createuser(apihelper);
let id=userresponse.id;

let response=await apihelper.del(`/public/v2/users/${id}`,authtoken);
expect(response.status).toBe(204);

let getresponse=await apihelper.get(`/public/v2/users/${id}`,authtoken);
console.log(getresponse.body);

expect(getresponse.status).toBe(404)
expect(getresponse.body.message).toBe('Resource not found');
})