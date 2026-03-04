
import { defineConfig, devices } from '@playwright/test';
 
export default defineConfig({
  testDir: './tests',

  workers: 1,
  retries:2,

  timeout: 40 * 1000,
expect: {
    timeout: 5000
  },

  fullyParallel: true,
  
  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,
  
  reporter:[ 
    
    ['html'],

  ["allure-playwright"],


  ],
  use: {

    screenshot: 'on',

   
    trace: 'on',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },


   {

      name: 'firefox',
     use:{

      ...devices["BlackBerry Z30 landscape"],

     headless:false,

     permissions:["geolocation"],

     ignoreHTTPSErrors:true,

     video:"retain-on-failure",

     }
     
      

   },
   {

    name: "edge",
    use:{

      viewport:{height:800,width:600},

      headless:false,
    

   }
  }

    
  ],

});

