describe("API Test Automation - Registration and Login", () => {
  const baseUrl = "https://osc-ultimate-demo.mageplaza.com/rest/V1";
  const timestamp = Date.now();
  const testEmail = `testuser${timestamp}@mailinator.com`;
  const testPassword = "Test@1234";

  context("Registration API", () => {
    it("Should successfully register a new customer", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/customers`,
        headers: { "Content-Type": "application/json" },
        body: {
          customer: {
            firstname: "Test",
            lastname: "User",
            email: testEmail,
          },
          password: testPassword,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("email", testEmail);
      });
    });

    it("Should fail registration with an existing email", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/customers`,
        headers: { "Content-Type": "application/json" },
        failOnStatusCode: false,
        body: {
          customer: {
            firstname: "Test",
            lastname: "User",
            email: testEmail,
          },
          password: testPassword,
        },
      }).then((response) => {
        expect(response.status).to.eq(400);
      });
    });

    it("Should fail registration with missing required fields", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/customers`,
        headers: { "Content-Type": "application/json" },
        failOnStatusCode: false,
        body: {
          customer: {
            firstname: "",
            lastname: "",
            email: "",
          },
          password: "",
        },
      }).then((response) => {
        expect(response.status).to.be.oneOf([400, 422]);
      });
    });
  });

  context("Login API", () => {
    it("Should successfully login with valid credentials", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/integration/customer/token`,
        headers: { "Content-Type": "application/json" },
        body: {
          username: testEmail,
          password: testPassword,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.a("string");
        expect(response.body.length).to.be.greaterThan(0);
      });
    });

    it("Should fail login with invalid credentials", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/integration/customer/token`,
        headers: { "Content-Type": "application/json" },
        failOnStatusCode: false,
        body: {
          username: "wrong@email.com",
          password: "wrongpassword",
        },
      }).then((response) => {
        expect(response.status).to.eq(401);
      });
    });

    it("Should fail login with empty credentials", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/integration/customer/token`,
        headers: { "Content-Type": "application/json" },
        failOnStatusCode: false,
        body: {
          username: "",
          password: "",
        },
      }).then((response) => {
        expect(response.status).to.be.oneOf([400, 401]);
      });
    });
  });
});
