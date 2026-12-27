import {test,expect} from '../../src/fixtures/apifixture'
import AJV from 'ajv'

let ajv=new AJV();
let userschema={
  "type": "object",
  "properties": {
    "id": {
      "type": "number"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "gender": {
      "type": "string"
    },
    "status": {
      "type": "string"
    }
  },
  "required": [
    "id",
    "name",
    "email",
    "gender",
    "status"
  ]
}

let token=process.env.TOKEN!;
let auth={Authorization:`Bearer ${token}`};

let user={
    name:'rishi 123',
    email:`rishi${Date.now()}@use.com`,
    gender:'male',
    status:'active'
}
test('single user schema validation',async({apihelper})=>{
let response=await apihelper.post('/public/v2/users',user,auth);
let id=response.body.id;

let getresponse=await apihelper.get(`/public/v2/users/${id}`,auth);

let validate=ajv.compile(userschema);
let status=validate(getresponse.body)

if(!status){
console.log('schema errors:',validate.errors)
}

expect(status).toBeTruthy()
})



test('get all users',async({apihelper})=>{
let arrayschema={
  "type": "array",
  "items": userschema
}
let response=await apihelper.get('/public/v2/users',auth);

let validate=ajv.compile(arrayschema);
let status=validate(response.body);

if(!status){
console.log('schema errors:',validate.errors)
}

expect(status).toBeTruthy()
})

