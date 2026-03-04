class loginPage {

    constructor(page) {


        this.page = page;
        this.username=page.getByRole("textbox", { name: "Username" });
        this.password=page.getByRole("textbox", { name: "Password" });
        this.radiobtn=page.getByLabel('User', { exact: true });
          this.popup=page.getByRole('button', { name: 'Okay' })
      
        this.dropdown=page.getByRole('combobox');
        this.checkbox=page.locator('#terms');
        this.signinBtn=page.getByRole("button", { name: "Sign in" });

    }

    async gotoUrl(){

        await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/#");

    }


        async login(username, password) {
            await this.username.fill(username);
            await this.password.fill(password);
            await this.radiobtn.click();
            await this.popup.click();
            await this.dropdown.selectOption('stud');
            await this.checkbox.waitFor({state: 'visible'});
            await this.checkbox.click();
            await this.signinBtn.click();
        }



}

export {loginPage}