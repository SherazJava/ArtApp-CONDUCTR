export class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.purchaseButton = page.locator('.purchase-button');
    this.termsCheckbox = page.getByRole('checkbox', {
      name: /please confirm you accept/i
    });

    this.emptyFieldsError = page.locator(".validation-message");
    this.firstName = page.getByLabel('First Name*');
    this.lastName = page.getByLabel('Last Name*');
    this.dob = page.getByLabel('Date of Birth*');
    this.stateroom = page.getByLabel('Stateroom Number*');
    this.bookingNumber = page.getByLabel('Booking Number');
    this.shippingContact = page.getByLabel('Shipping Contact*');
    this.email = page.getByLabel('Email Address*');

    this.street = page.getByLabel('Street*');
    this.city = page.getByLabel('City*');
    this.postCode = page.getByLabel('PostalCode*');

    this.successMessage = page.getByText(/order placed/i);
  }

  async submitEmptyForm() {
    await this.purchaseButton.click();
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async fillForm(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.dob.fill(data.dob);
    await this.stateroom.fill(data.stateroom);
    await this.bookingNumber.fill(data.bookingNumber);
    await this.shippingContact.fill(data.contact);
    await this.email.fill(data.email);

    await this.street.fill(data.street);
    await this.city.fill(data.city);
    await this.postCode.fill(data.postcode);
  }

  async purchase() {
    await this.purchaseButton.click();
  }

  async getSuccessMessage() {
    return await this.successMessage.textContent();
  }

async hasEmptyFieldError() {
  const errors = await this.emptyFieldsError.allTextContents();

    return errors.some(text =>
        /please ensure all fields marked \* are completed/i.test(text)
  );
}

};