**Software Testing:**  
It is the systematic process of evaluating the application/product for identifying the gap between required behaviour and actual behaviour and undercovering heading risk so that users can work or operate the product without any critical issue and without damaging the workflow.

**QA(Quality Assurance):**  
It is the proactive, process-oriented set of practices designed to prevent defects and ensure a software product meets a defined set of quality standards before it reaches the user.  
QA is not just focused on detecting bugs or issues; rather, it focuses on preventing them from happening when the code is yet to be written. QA improves the workflow for the development of the product by reviewing the requirements early and establishing the coding and testing standards.

**Software Development Life Cycle:**

1. Planning:  
   * Define the project with its goals and scope.  
   * Estimate budget, resources, and timeline.  
   * Identify risks  
2. Requirement analysis:  
   * Gather user and business requirements.  
   * Define functional and non-functional requirements  
3. Design:  
   * Create system architecture  
   * Design the database, UI, and workflows.  
4. Development:  
   * The developer writes the codes  
   * Performs code reviews and unit testing  
5. Testing:  
   * QA team verifies the application and plans the tests  
   * Execute test cases and report the test defects  
6. Deployment  
   * Release the application to production.  
   * Perform smoke testing after deployment   
7. Maintenace  
   * Fix bugs.  
   * Add and remove the features  
   * Release the updates

**Role of QA in SDLC**

| Phases | QA Activity |
| :---- | :---- |
| Requriments  | Reviews the Requirements |
| Designs  | Review the design for testability |
| Development  | Prepare the test cases |
| Testing | Execute tests and report bugs |
| Deployment | Perform Smoke Testing  |
| Maintenance | Retest Fixes and regression  |

**Software Testing Life Cycle**

1. Requirements Analysis  
   1. Review requirements (SRS, user stories)  
   2. Identify testable requirements.  
   3. Clarify ambiguities.

Deliverables:

* Requirement analysis reports   
* RTM(Requirements Tracebility Matrix)

2. Test Planning  
   1. Define testing scope and objectives  
   2. Estimate Effort and resources.  
   3. Select testing tools and strategies

	Deliverables:

* Test Plans  
* Test Estimation

3. Test Case Development  
   1. Create Test cases and test Scenarios  
   2. Prepare Test Data  
   3. Review the test Case

	Deliverables:

* Test cases  
* Test data

4. Test environment Setup  
   1. Prepare hardware, software, and test environment  
   2. Verify environment readiness

	Deliverables

* Test Environment setup

5. Test execution:  
   1. Execute test cases.  
   2. Record actual results.  
   3. Mark Pass/Faill status.

	Deliverables

* Test execution reports

6. Defect Report and tracking  
   1. Log Defects in a bug tracking tool.  
   2. Track the defect status until closure  
   3. Retest fixed defects.

	Deliverables

* Bug Report  
* Defects Logs

7. Test Closure  
   1. Evaluate the  test completion criteria  
   2. Prepare a Test summary report  
   3. Document lessons learned

	Deliverables

* Test Closure Report  
* Test Metrics.

**Manual and Automated Testing:**

**Manual Testing:** The tester acts as a real end user by clicking buttons, entering data, navigating the screen, and visually observing how the software behaves without using automation scripts and code.  
Human observation helps you immediately notice if the text overlaps an icon, a button feels unresponsive, and other unusual things that scripts completely miss.

**Automated Testing:** It is the process of writing the scripts  using tools like cypress playwright to automatically launch the app, perform actions and verify expected results without human error.  
A QA  engineer writes a test script once. Those scripts can run automatically every time in testing scenarios.   
In this testing, it executes specific tasks as per the code scripts written. 

**Smoke Testing:**

* It is high-level testing performed on a new build to ensure that the application’s critical functionalities work  
* Covers only the functionalities  
* Performed after a new build is deployed  
* Usually executed manually or automatically  
* Takes less time

**Sanity Testing** 

* Performed after a bug is fixed  
* It is narrow but deep testing  
* Focuses on functionalities   
* It is usually unscripted or exploratory 

**Integration Testing**

* Integration testing verifies that different modules of an application work together correctly.  
* Validates the data flow and communication between the modules. 

**Regression Testing** 

* It is a type of testing that is performed when new code changes, a bug is fixed, or some enhancement is done without a change in the features  
* Example: the payment gateway had a bug and is being fixed; now the whole module from login to payment being successful will be tested  
* It is also done when the database is changed

**Severity**

* It can be defined as how critical the bug is for the system or from a technical perspective  
* Four levels of testing  
  * Critical S1  
    * When the entire application or a critical module fails  
  * High S2  
    * When a bug affects major functionality and causes it to fail  
  * Medium S3  
    * When functionality works but works partially   
  * Low S4  
    * A minor issue mostly in UI/UX

**Priority**

* It is mostly related to how quickly the issue should be fixed   
* 3 Levels  
  * High P1: should be fixed immediately    
  * Medium P2: Should be fixed in upcoming progress  
  * Low P3: Can be fixed later

**Risk-based Automated Testing:** It is an approach where test cases are selected for automation based on the risk they pose to the business, users, or the application itself. Instead of automating each test, QA teams define the areas where the automation should be done for testing. 

Test cases are prioritized for automation based on the risk level, business impact, frequency of use, and likelihood of failure.  
High-risk and business-critical functionalities are automated tested first to maximize testing effectiveness and reduce project risk. 

**Requirement Analysis:**   
It is the process of understanding and reviewing the application requirements to identify what needs to be tested.

* Understand the functionalities of the applications.  
* Identify testable requirements.  
* Clarify missing or ambiguous requirements.  
* Determines test scope and test scenarios.  
* Identify risk and dependencies.

Two types of Requirements:

* Functional   
* Non Functional

**Equivalence partitioning:**

It divides input data into valid and invalid groups so that one test case can represent each group

Example:

| Partition | Type  | Example |
| :---- | :---- | :---- |
| Valid UserName | valid | Standard\_user |
| Invalid username | invalid | 78@user14 |
| Empty username | invalid | “” |
| Valid Password | valid | hello@1547\!\# |
| Invalid Password | Valid | wrongpassorf |
| Empty Username | invalid | “” |

**Boundary Value Analysis (BVA):**

Boundary value focuses on the edges of the accepted limit. Normally, it has three cases: boundary, boundary \+1, and boundary \-1. 

Example

For a zip code that has 5 digits. 

| Test Data | Type |
| :---- | :---- |
| 4 Digits (9999) | Boundary \-1 |
| 5 Digits (10000) | Boundary  |
| 6 Digits (100000) | Boundary \+1 |

**Requirement Traceability Matrix:** 

* It is a QA document to ensure that every requirement is mapped to one or more test cases  
* All the requirements are ensured to be tested  
* RTM has a QA engineer verify that nothing in the requirement has been missing 

**Structure of RTM**

* Requirement ID  
* Requirement Description  
* Test Scenario  
* Test Case ID  
* Test Type  
* Priority   
* Defect ID

**Type of Traceability**

1. Forward Traceability:  
   * Requirement—\>Test Scenario—-\>Test case  
2. Backward Traceability:  
   * Test Case—\>Test Scenario—--\>Requirements  
3. Bidirectional Traceability:   
   * Requirement ←—-\>Test Case

**Test Case Template**

* Test Case ID:  
* Test Scenario/Module:  
* Test Case Title:  
* Precondition:  
* Test Data:  
* Test Steps:  
* Excepted result  
* Actual Result:  
* Status:  
* Priority:  
* Remarks:

**Bug Report Template:**

**Bug Report Name and Title**

* Bug ID: *Name and Number*  
* Title/Summery: *A short description of the issue*  
* Module/Features: *The area where a bug was found*  
* Environment: *Where did the bug occur*  
  * Browser:  
  * OS:  
  * Build Version:  
* Precondition: *Condition required before reproducing the bug*  
* Steps to Reproduce: *How was the bug found*  
* Expected Results: *What should have been*  
* Actual Results: *What bug we found*  
* Severity:*Depending upon the criticality of bug  ‘S1’, ‘S2’, ‘S3’, ‘S4’*  
* Priorities: *Depending when to fix bug ‘H1’, ‘H2’, ‘H3’*  
* Evidence: *Screenshots or Video Recordings*  
* Reporter: *Who found the bug*

Playwright:

* It’s an automation testing framework used to test a web application.  
* It uses a language like JavaScript, TypeScript, Python, and more.  
* It supports three major browser engines: Chromium, Firefox, and WebKit.

Test Runner in Playwright:

| Term | Meaning |
| ----- | ----- |
| `test()` | Defines a test case |
| `page` | Represents a browser tab |
| `await` | Waits for an asynchronous operation |
| `expect()` | Verifies an expected result |
| `page.goto()` | Opens a webpage |

**Important play right command** 

\# Install Playwright  
npm init playwright@latest

\# Install browsers  
npx playwright install

\# Run all tests  
npx playwright test

\# Run tests in Chromium  
npx playwright test \--project=chromium

\# Run browser visibly  
npx playwright test \--headed

\# Open Playwright UI  
npx playwright test \--ui

\# View HTML report  
npx playwright show-report

**DOM**

* DOM (Document Object Model) is a structured representation of an HTML webpage.  
* Playwright uses locators to identify and interact with elements in the DOM.

Example:

\<input id="username" type="text"\>

\<button id="login"\>Login\</button\>

**Locators**: 

A locator identifies an element on a webpage.

example:

page.locator('\#username');

1\. Role locator

page.getByRole('button', { name: 'Login' });

2\. Label locator

page.getByLabel('Username');

3\. Placeholder locator

page.getByPlaceholder('Enter username');

4\. Test ID locator

page.getByTestId('login-button');

5\. CSS selector

page.locator('\#username');

6\. XPath selector

page.locator('//input\[@id="username"\]');

Playwright recommends prioritizing user-facing locators such as roles and labels, as well as explicit test IDs, for resilient tests.

**Navigation and Form Input**

test('Fill login form', async ({ page }) \=\> {

  await page.goto('/'); //navigates to the webpage

  await page.locator('\#user-name').fill('standard\_user'); //locates the username field and fills

  await page.locator('\#password').fill('secret\_sauce'); //locates the password field and ilfls

  await page.locator('\#login-button').click();// clicks on button 

  await expect(page).toHaveURL(/inventory.html/); // navigates to the inventory page

});

**Reviewing the Application (Sauce Labs)**

It is a demo e-commerce web application for testing and automation. 

**The main features:**

* User Login  
* Product Listing   
* Product Sorting  
* Product Details  
* Add to Cart  
* Remove from Cart  
* Shopping Cart  
* Checkout process  
* Order confirmation Process   
* Logout 

**Test case Scenarios:**

1. Verifying login with Valid credentials  
2. Verify login with an invalid username and valid password  
3. Verify login with a valid username and invalid password  
4. Verify login with an invalid username and an invalid password  
5. Verify login with empty username and password  
6. Verify each product displayed has the correct image and corresponding name  
7. Verify the user can add the product to the shopping cart  
8. Verify acceptance of strings and integers in the zip code  
9. Verify sorting the catalog in inventory in descending order  
10. Verify sorting the catalog by price from low to high  
11. Verify sorting the catalog by price from high to low  
12. Verify social media Hyperlink Functionality in the footer section  
13. Verify the logout button for the user to log out of the account  
14. Verify the dynamic Catalog slider functionality  
15. Verify the dynamic Catalog Lazy load functionality  
16. Verify the Dynamic Catalog Spinner  
17. Verify the  Navigation to the About Page  
18. Verify the Navigation of Product from the inventory page after clicking  
19. Verify the navigation to the Inventory page from Dynamic Catalog  
20. Verify the adding of the product to the cart  
21. Verify the removal of the product from the cart  
22. Verify the adding of all the products to the cart   
23. Verify entering the details in the form while checking out   
24. Verify the checkout Description of the product at the final billing option  
25. Verify the acceptance of the ordered product   
26. Verify the download of the PDF of the placed order details  
27. Verify the details of the placed order as per the description  
28. Verify the navigation from Checkout: complete to the home

**20 Best Automation Candidates for SauceLab** 

| ID | Feature/Module | Automation Candidate  | Reason for automation  |
| :---- | :---- | :---- | :---- |
| AC-01 | Login | Vali Login | Frequently executed |
| AC-02 | Login | Invalid Username Login | Validates authentication |
| AC-03 | Login | Invalid Password Login | Validates security and authentication |
| AC-04 | Login | Empty username and password  | Mandatory Field validation  |
| AC-05 | Cart | Adding a product to the cart | Core business functionalities |
| AC-06 | Cart | Removing a product from the cart | Frequently tested |
| AC-07 | Cart  | Cart count validation | Frequently tested |
| AC-08 | Checkout | Checkout with empty fields | Form validation |
| AC-09 | Checkout  | Checkout without First Name | Form validation |
| AC-10 | Checkout  | Checkout without Last name | Form validation |
| AC-11 | Checkout | Checkout without Zip code | Form validation |
| AC-12 | Inventory | Sorting by price Low to High | business functionalities  |
| AC-13 | Inventory  | Sorting by price High to Low | business functionalities  |
| AC-14 | Inventory | Sorting by name Z to A | business functionalities  |
| AC-15 | Checkout Navigation | Cancel checkout to Inventory | Frequently used navigation |
| AC-16 | Checkout Navigation | Cancel checkout to cart | Frequently used navigation |
| AC-17 | Navigation | Placing the order  | Frequently used navigation |
| AC-18 | Logout | Logout Functionalities | Smoke Testing |
| AC-19 | Login an logout | Login to Logout functionalities  | Smoke Testing |
| AC-20 | Login, Inventory, Cart, Checkout and Logout  | Integrating all the modules for the flow of the application  | Integration Testing  |

**Test data** 

| Test Data ID | Fields | Valid and invalid | Values |
| :---- | :---- | :---- | :---- |
| TD-001 | Valid username | Valid | standard\_user |
| TD-002 | Valid password | Valid | secret\_sauce |
| TD-003 | Invalid username  | Invalid | user |
| TD-004 | Empty username | Invalid | “” |
| TD-005 | Invalid Username | Invalid | user\_ |
| TD-006 | Invalid Password | Invalid | secret |
| TD-007 | Invalid Password | Invalid | \_sauce |
| TD-008 | Empty Password | Invalid | “” |
| TD-009 | First Name | Valid | Sachin |
| TD-010 | Last Name | Valid | Ghimire |
| TD-011 | Zip Code/Postal code  | Valid | 10213 |
| TD-012 | Empty First Name | Invalid | “” |
| TD-013 | Empty Last Name | Invalid | “” |
| TD-014 | Empty ZIP Code/Postal code | Invalid | “” |
| TD-015 | Invalid Zip Code/postal code | Invalid | 14five9six20 |

**Test Case and Bug report(Link)**

[Test Case and Bug Report: Week 1 and Week 2](https://docs.google.com/spreadsheets/d/1YKKJ7n1mUo88XsleslHamVbcrsGSEfegJrvAKNnazew/edit?usp=sharing)

