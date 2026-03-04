const {test , expect}=   require("@playwright/test");
const { isArrayBufferView } = require("util/types");



test.skip ("Browser Context Playwright",async({browser})=>{

     const context=await browser.newContext();
     
    const page= await  context.newPage();


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");


  console.log( await page.title());

await expect (page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");


})

test.skip ("Locator Practice",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill ("Learning@830$3mK");

    await page.locator("(//span[@class='checkmark'])[2]").click();
    await page.locator("#okayBtn").click();
    await page.locator("#terms").check();
await page.locator(".btn-md").click();
 console.log(await page.locator("[style*='display: block']").textContent());




}) 


test.skip ("Strict mode violation Practice",async({page})=>{

       await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill ("Learning@830$3mK2");

    await page.locator("(//span[@class='checkmark'])[2]").click();
    await page.locator("#okayBtn").click();
    await page.locator("#terms").check();
await page.locator(".btn-md").click();

await page.waitForLoadState("networkidle");
await page.locator("h4 a").first().waitFor();
console.log(await page.locator(".card-body").allTextContents());



})


test.skip("Sattic dropdown handling",async({page})=>{



       await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill ("Learning@830$3mK2");

    await page.locator("(//span[@class='checkmark'])[2]").click();
    await page.locator("#okayBtn").click();
    const dropdown= page.locator("select.form-control");

    await dropdown.selectOption("consult");

    await page.pause();

})


test.skip("Radio button handling",async({page})=>{


       await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill ("Learning@830$3mK2");

    await page.locator("(//span[@class='checkmark'])[2]").click();

    await expect(page.locator("(//span[@class='checkmark'])[2]")).toBeChecked();

     expect(await page.locator("(//span[@class='checkmark'])[2]").isChecked()).toBeTruthy();
})



test.skip("Get attribute value",async({page})=>{



await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");

await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class", "blinkingText");





})


test.skip("Child window handling",async({browser})=>{

   const context=  await browser.newContext();
    const page= await context.newPage();

await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");  


  const [newpage]= await Promise.all([


          context.waitForEvent("page"),
          page.locator("a[target='_blank']").click()  

])

let arr= await newpage.locator(".red").textContent();

const myText= arr.split("@")[1].split(" ")[0];

console.log(myText);

})