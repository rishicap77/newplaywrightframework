import test, { request } from "@playwright/test"

let token={
    Authorization:'Bearer gorest_uJ32JKsIZxkbvQP0QH0JYsOZvpL9Vjz6LOGPOF7MAfd1jQ80C'
}
    //get all or single users
test('get single or all users',async({request})=>{
    let response=await request.get('https://gorest.co.in/public/v2/users/8729765',{
        headers:token,
 });
// console.log(response);
 console.log(await response.json())
 console.log(response.status())
})
let date=Date.now()
let body={
     name: 'joy simon 2',
    email: `joysimon2${date}@yopmail.com`,
    gender: 'male',
    status: 'active',
    state:'hyd'
}
test('create new user',async({request})=>{
    let response=await request.post('https://gorest.co.in/public/v2/users',{
        headers:token,
        data:body
    });
    console.log(await response.json())
    console.log(response.status())
})

let updatebody={
     name: 'joy simon 1',
    email: 'joysimon1@yopmail.com',
    gender: 'female',
    status: 'active'
}
test('update the user',async({request})=>{
    let response=await request.put('https://gorest.co.in/public/v2/users/8729765',{
        headers:token,
        data:updatebody
    });
    console.log(await response.json())
    console.log(response.status())
})

let patchbody={
    status:'inactive'
}
test('partial update the user',async({request})=>{
    let response=await request.patch('https://gorest.co.in/public/v2/users/8729765',{
        headers:token,
        data:patchbody
    });
    console.log(await response.json());
    console.log(response.status());
})

test('delete the user',async({request})=>{
    let response=await request.delete('https://gorest.co.in/public/v2/users/8729765',{
        headers:token
        
    });
    //console.log(await response.json());
    console.log(response.status());
})
