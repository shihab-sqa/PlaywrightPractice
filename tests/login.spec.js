import {test,expect} from "@playwright/test";
import {loginPage} from "./loginPage";   

const info=JSON.parse(JSON.stringify(require("./data.json")));
  

for (const set of info) {

 test.skip(`Check My log for ${set.email}`,async({page})=>{

    
 const login= new loginPage(page);

    await login.gotoUrl();
    await login.login(set.email,set.password)



 })

}