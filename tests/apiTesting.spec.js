const {expect,test,request}= require("@playwright/test");

let token;
const loginPayload = {"userEmail":"shihabzzhasan@gmail.com","userPassword":"12345"}

test.skip("API Testing",  async ()=>{

 

   const apiContext  = await request.newContext()

  const response=  await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {

   data: loginPayload,
    
   
    })

     const jsonResponse= await response.json();

     const token=jsonResponse.token;

     console.log("My Token Is :",token);

})

test.only("Login API Testing with Token", async ({page})=>{

   await page.addInitScript(value => {

    window.localStorage.setItem("token",value);   

}, token);

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");


let productName="iphone 13 pro";

   let products=page.locator(".card-body");


   for(let i=0;i<await products.count();i++){

       if   ( await products.nth(i).locator("b").textContent()===productName){

               await products.nth(i).locator("text= Add To Cart").click();

               break; 


       }     



   }



});