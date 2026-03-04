const {test,expect}=require("@playwright/test")



test.skip("Visual Testing",async({page})=>{

 await page.goto("https://qa.dev-adventure.com/");

 await page.screenshot({path:"land.png"})

 await page.locator("#carouselExampleIndicators").screenshot({path:"carousel.png"})


 expect (await page.screenshot()).toMatchSnapshot("land.png");





})