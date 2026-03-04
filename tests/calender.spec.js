






const {test,expect}= require("@playwright/test");




test.describe.configure({mode:"parallel"});

test("@Web   Calendar Date Picker Handling",async({page})=>{

    const year="2024";
    const month="March";
    const date="20";

await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

await page.locator(".react-date-picker__calendar-button__icon").click();
await page.locator(".react-calendar__navigation__label__labelText").click();
await page.locator(".react-calendar__navigation__label").click();
await page.locator("text="+year).click();
await page.locator("text="+month).click();
await page.locator("text="+date).nth(2).click();

await page.locator(".react-date-picker__inputGroup__input").nth(2).getAttribute("value",year);


})