import fs from 'fs'

export class JSONhelper{
  static readjsondata(filepath:string):Record<string,string>[]{
      return JSON.parse(fs.readFileSync(filepath,'utf-8'))
  }
}