1. ## **Introduction**

Over the past four weeks, the internship focused on building a solid foundation in Software Quality Assurance (QA) while gradually progressing into hands-on manual and automated testing. The program began with core theoretical concepts before shifting into practical application, demonstrating how quality assurance integrates directly into the software development process.

### **1.1. Internship Scope**

The internship covered the full progression from QA fundamentals to basic test automation and version control workflows. The first week centered on the Software Development Life Cycle (SDLC) and Software Testing Life Cycle (STLC), with particular emphasis on how QA engineers collaborate with developers across different stages. Core areas of study included manual testing principles, defect management, and the distinctions between smoke, sanity, integration, regression, and load testing.

From there, the scope expanded into practical test planning and documentation. Key activities included evaluating defects based on severity and priority, applying boundary value analysis, mapping requirements through a Requirement Traceability Matrix (RTM), and understanding risk-based testing. Beyond testing itself, the internship incorporated broader technical workflows linking repositories to GitHub for version control, transitioning the workstation environment between Windows and Omarchy (Linux) to gain familiarity with Linux operations, and maintaining organized documentation using Google Docs and Sheets.

### **1.2. QA and Automation Objectives**

The primary objective of the four-week program was to bridge the gap between theoretical testing knowledge and reliable execution. On the manual side, the focus was on writing clear, detailed test scenarios and test cases, executing them systematically, and producing reproducible defect reports that developers can readily act upon.

On the automation side, the objective was to gain practical experience with Playwright and TypeScript. This involved understanding the Document Object Model (DOM), identifying stable locators, and translating manual test flows into automated scripts. Alongside UI testing, the program aimed to establish proficiency in API testing and demonstrate how automated checks support faster, more consistent feedback across a project.

### **1.3. Applications Tested**

To apply these concepts in practice, testing was carried out across a combination of standard practice platforms and peer-built projects:

* **SauceDemo:** Served as the primary environment for both manual and automated UI testing. Over 40 detailed test cases were documented and executed manually; resulting bug reports were reviewed, and selected workflows were subsequently automated using Playwright.  
* **ReqRes API:** Used to practice automated API testing and strengthen understanding of request-response validation.  
* **Internal Colleague Projects:** Two separate peer-developed projects—the Employee Management system and the Hospital Management System (HMS) API—were also tested, providing experience in applying test cases and API validations to active, evolving applications rather than solely static demo sites.

2. ## **Methodology**

### **2.1 Testing Activities**

During the four-week internship, testing activities progressed from foundational software quality concepts to manual execution and automated UI and API testing. Each phase built on the previous one to establish a structured, end-to-end testing workflow.

#### **2.1.1. SDLC/STLC and Testing Concepts**

The initial phase focused on understanding the Software Development Life Cycle (SDLC) and Software Testing Life Cycle (STLC), highlighting how QA activities align with each stage of development. Core testing levels and types were reviewed, including smoke, sanity, integration, regression, and load testing. Particular attention was given to defect management, distinguishing between severity (the technical impact of a defect on the system) and priority (the urgency with which a defect should be resolved)—as well as risk-based testing principles to determine which areas warranted early or automated coverage.

#### **2.1.2. Test-Case Design**

Structured test design techniques were applied to translate application requirements into clear, traceable test scenarios and test cases. Methods such as Boundary Value Analysis (BVA) were used to identify edge cases, while a Requirement Traceability Matrix (RTM) was introduced to map requirements to corresponding test cases and track coverage. Test documentation was maintained in Google Docs and Google Sheets, ensuring each test case included clear preconditions, test steps, input data, and expected results.

#### **2.1.3. Manual Testing**

Manual testing was conducted primarily on the SauceDemo web application to verify core user workflows before automation. Over 40 detailed test cases (41 documented in total) were executed methodically, resulting in 38 passed and 3 failed cases. Functional defects identified during execution were documented with reproducible steps, expected versus actual behavior, supporting evidence, and appropriate severity and priority classifications.

#### **2.1.4. Playwright UI and API Automation**

To reduce repetitive manual checks and improve regression feedback, automated testing was implemented using Playwright with TypeScript. On the UI side, 40 automated test blocks were developed by inspecting the Document Object Model (DOM), applying stable locator strategies, and automating key user flows. On the API side, 11 Playwright API test blocks were written against the ReqRes API to validate HTTP status codes, response payloads, and basic contract behavior.

#### **2.1.5. Postman REST and GraphQL Testing**

API testing was further expanded using Postman to validate both RESTful and GraphQL endpoints across practice and peer-developed projects, including the Employee Management system and the Hospital Management System (HMS) API. A total of 14 REST requests and 10 GraphQL requests were created and tested, alongside 10 HMS API requests and 22 Employee Management system requests. Activities included verifying HTTP status codes, headers, JSON response structures, and GraphQL query and mutation payloads, along with handling authentication, environment variables, and assertion checks for negative and boundary scenarios.

### **2.2. Tools Used**

The internship relied on a combination of test automation frameworks, API clients, version control, continuous integration, and practice targets to support manual verification, UI automation, and dual-tool API testing.

* **Playwright:** Served as the primary framework for both UI automation (cross-browser execution, locators, traces, and HTML reporting) and automated API testing (HTTP status, headers, and payload validation).  
* **TypeScript:** Used as the strongly typed scripting language for Playwright UI and API test suites, enabling type-checked automation code and catching issues early.  
* **Postman:** Used alongside Playwright as an API client to build, organize, and execute REST and GraphQL requests, manage environment variables, and run response assertions across SauceDemo (API cases), ReqRes API, and internal projects.  
* **VS Code:** Functioned as the main code editor for writing Playwright scripts, managing project configurations, and debugging test failures.  
* **Git / GitHub:** Provided version control and remote repository hosting for tracking changes, managing history, and collaborating on test code.  
* **GitHub Actions:** Operated as the continuous integration (CI) workflow runner to execute automated checks and validate changes on repository events.  
* **SauceDemo:** Used as the sample e-commerce web application for manual test case execution, UI automation in Playwright, and API case validation in Postman.  
* **ReqRes API:** Served as the mock REST API service for practicing request-response validation and automated API testing in both Playwright and Postman.

#### **2.2.1 Supporting Notes on Setup**

API validation was carried out using both Postman and Playwright integrated into the TypeScript test suite, covering SauceDemo API cases, the ReqRes API, and the colleague-built Employee Management and Hospital Management System (HMS) API projects. Test documentation was maintained in Google Docs and Google Sheets alongside the repository, while pairing Playwright and TypeScript inside VS Code with Git/GitHub and GitHub Actions kept all UI and API checks auditable and repeatable.

### **2.3. Automation and CI**

Automated verification was structured around **Playwright** and **TypeScript** so UI and API checks could run consistently across local environments and continuous integration.

* **Cross-browser setup:** Playwright was configured to execute browser checks across supported engines rather than relying on a single local browser profile, helping surface rendering or timing differences early.  
* **TypeScript type checking:** Static type checks were run before or alongside test execution to catch mismatched fixtures, page helpers, and request contracts before runtime.  
* **npm scripts:** Standardized npm scripts grouped test commands (such as type checking, UI suites, API checks, and report viewing) so runs did not depend on manually typed CLI flags.  
* **Reporting and diagnostics:** Execution outputs were captured through HTML reports, failure screenshots, and Playwright traces, giving clear DOM snapshots, network activity, and step timelines for triage.  
* **GitHub Actions workflow:** A workflow file automated test runs on repository events (such as pushes or pull requests), installing dependencies, executing checks, and retaining artifacts so results remained verifiable outside a single workstation.

3. ## **Results and Testing Outcomes**

### **3.1. Test Coverage**

Testing activities spanned manual execution, browser automation, and dual-tool API validation across both reference targets and peer-developed backend systems (**Employee Management** and the **Hospital Management System (HMS) API**).

* **Manual Testing:** A total of 41 documented test cases were executed, with 38 passing and 10 failing (verify and reconcile the pass/fail total against the tracking sheet before final submission).  
* **Playwright Automation:** 40 automated UI test blocks and 11 automated API test blocks were developed and integrated into the TypeScript test suite.  
* **Postman API Testing:** 14 REST requests and 10 GraphQL requests were authored and executed in Postman, complemented by dedicated API test collections for the Employee Management system (22 requests) and the Hospital Management System (HMS) API (10 requests).

### **3.2. Defect Summary**

Defects were identified and documented during manual testing on SauceDemo and AIP testing on HMS. Each defect record included a unique Bug ID, severity and priority ratings, environment details, preconditions, step-by-step reproduction instructions, expected and actual results, and supporting evidence references, and was reported to the developer.

| Bug ID | Summary | Module | Severity | Priority |
| :---- | :---- | :---- | :---- | :---- |
| BUG-001 | All products in Inventory display the same broken/incorrect image (problem\_user) | Inventory | S3 Medium | P2 Medium |
| BUG-002 | Product Sauce Labs Backpack cannot be removed from the cart after clicking Remove | Inventory | S2 High | P1 High |
| BUG-003 | Sauce Labs Bolt T-Shirt cannot be added to the cart | Inventory | S2 High | P1 High |
| BUG-004 | Sauce Labs Fleece Jacket cannot be added to the cart | Inventory | S2 High | P1 High |
| BUG-005 | Product name renders as internal code string (Test.allTheThings() T-Shirt (Red)) | Inventory | S3 Medium | P2 Medium |
| BUG-006 | Clicking Sauce Labs Fleece Jacket opens an ITEM NOT FOUND page with a random description | Product Inventory | S2 High | P2 Medium |
| BUG-007 | Entering the Last Name overwrites or changes the First Name field | Checkout | S2 High | P2 Medium |
| BUG-008 | About page returns a 404 error | Checkout | S2 High | P1 High |
| BUG-009 | Dynamic catalog lazy loading enters an infinite scrolling loop | Catalog | S4 Low | P3 Low |
| BUG-010 | Checkout proceeds to the user details page even when the shopping cart is empty | Checkout | S3 Medium | P2 Medium |

### **3.3. Challenges and Solutions**

Several technical obstacles were encountered during environment setup, automation scripting, and API validation:

* **Browser system dependencies:** Running Playwright browsers on Linux and CI required operating-system-level runtime libraries that were not initially installed. Installing the required system dependencies alongside the Playwright browser binaries resolved launch failures.  
* **Missing Playwright locators:** Dynamic elements and differing user states caused certain selectors to miss targets or fail intermittently. Inspecting the DOM and switching to resilient role-, label-, and attribute-based locators stabilized UI execution.  
* **Environment and private-IP configuration:** Moving between local machines, private-IP peer servers, and hosted practice endpoints introduced base-URL and header mismatches. Centralizing URLs, keys, and environment variables within Postman environments and Playwright configuration kept requests consistent across targets.  
* **GraphQL assertion issues:** Because GraphQL endpoints frequently return 200 OK even when logical errors occur inside the response body, assertions were revised to inspect nested data and errors fields rather than relying solely on HTTP status codes.  
* **Test isolation and duplicate data:** Repeated CRUD executions left behind stale records and triggered duplicate-entry failures. Introducing unique test payloads, chained environment IDs, and cleanup steps prevented cross-test interference.  
* **TypeScript setup and package configuration:** Initial Playwright runs encountered module, type-checking, and script configuration conflicts. Aligning tsconfig, dependency versions, and npm scripts allowed type checking and automated test runs to execute cleanly together.

4. ## **Lessons Learned**

The four-week internship reinforced practical engineering habits across test automation, API verification, continuous integration, and quality documentation.

### **4.1. Stable locator strategy:** 

Reliable UI automation depends on targeting elements through resilient attributes such as semantic roles, labels, and explicit test identifiers rather than fragile CSS paths or layout-dependent selectors. Taking time to inspect the DOM before writing assertions reduces flakiness and lowers maintenance effort as interfaces evolve.

### **4.2. Negative testing:** 

Verifying only expected happy-path flows leaves critical validation gaps. Testing invalid credentials, empty fields, boundary inputs, and unexpected user actions surfaced edge-case defects (such as bypassing empty-cart checks and overwriting checkout form fields) that would otherwise pass undetected.

### **4.3. HTTP and GraphQL response validation:** 

Effective API testing extends beyond checking HTTP status codes. For REST endpoints, verifying headers, content types, and JSON schema structures ensures contract accuracy; for GraphQL APIs, inspecting nested data and error fields inside the response payload is essential since logical failures frequently return 200 OK.

### **4.4. CI validation**

Running tests solely on a local machine can mask missing dependencies, environment discrepancies, and TypeScript configuration issues. Integrating Playwright execution and static type checking into a GitHub Actions workflow confirmed that suites remained reproducible and verifiable in a clean environment.

### **4.5. Test documentation**

Structured test cases, requirement traceability matrices, and organized API collections keep testing scope transparent and auditable. Maintaining consistent IDs and accurate execution totals across documents prevents ambiguity when reviewing coverage or handing off work.

### **4.6. Defect reporting**

Clear, actionable bug reports shorten triage cycles. Recording a unique Bug ID, severity and priority ratings, environment details, preconditions, step-by-step reproduction instructions, expected versus actual outcomes, and supporting evidence ensures that reported issues can be reliably reproduced and prioritized.

5. ## **Conclusion** 

Over the four-week internship period, the quality assurance effort followed a structured progression from foundational planning to automated, verifiable execution. Rather than treating manual checks, browser scripts, and API calls as isolated activities, the work followed SDLC and STLC principles, keeping requirements, test design, execution evidence, and defect tracking connected throughout. Manual testing established the initial baseline for user workflows, edge cases, and expected behavior before automation was introduced. Building on that foundation, Playwright and TypeScript were used to transform repeatable UI scenarios into maintainable, cross-browser automation supported by static type checking, stable locators, and diagnostic artifacts such as HTML reports, screenshots, and execution traces. In parallel, backend verification used a dual-tool approach: Postman supported interactive exploration, environment management, and validation across both REST and GraphQL endpoints, while Playwright API checks integrated status and contract assertions directly into the codebase. Git and GitHub maintained version control and reviewable history, and GitHub Actions automated test execution with retained artifacts beyond a single workstation. Applying this unified workflow across SauceDemo, ReqRes API, and the peer-developed backend service, the Employee Management and Hospital Management System (HMS) APIs established a scalable, auditable, and repeatable testing process.

## **Links:**

	**Note**: [QA\_Notes:\_Week\_1\_to\_Week\_4 ](https://docs.google.com/document/d/1TtJK5aTamfTS08gt1vGpYQM07h7bflqOQqA0m1nu7ko/edit?usp=sharing)  
	**Test Case, Bug Report and RTM:** [Test Case and Bug Report](https://docs.google.com/spreadsheets/d/1YKKJ7n1mUo88XsleslHamVbcrsGSEfegJrvAKNnazew/edit?usp=sharing)