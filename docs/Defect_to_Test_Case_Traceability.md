# Defect-to-Test-Case Traceability

| Test/Defect ID | Module | Test Case Coverage | Defect/Failure | Evidence to Attach |
|---|---|---|---|---|
| TC-LOGIN-001 | Login | Valid user login | UI login behavior differs from the browser or credential setup | Playwright screenshot or trace from `test-results/` |
| TC-CART-001 | Cart | Add/remove cart item and cart persistence | Item count or cart state is incorrect | Playwright trace/screenshot and test output |
| TC-CHECKOUT-001 | Checkout | Mandatory fields and order confirmation | Checkout fails or allows invalid state | Playwright screenshot and trace |
| TC-API-REQRES-001 | ReqRes API | GET, POST, PUT, PATCH, and DELETE requests | Unexpected HTTP status or response body | API response from Playwright report or terminal log |
| TC-GQL-001 | Rick and Morty GraphQL | Character, location, episode, pagination, and invalid filters | GraphQL assertion or data mismatch | Postman runner output and response export |
| TC-EMPLOYEE-001 | Employee API | Employee and department CRUD and invalid inputs | Backend status or validation mismatch | Postman response and status assertion |
| TC-HMS-001 | HMS API | Patient and doctor CRUD and invalid inputs | Local server status or validation mismatch | Postman response and status assertion |

## Evidence Rules

- Store generated reports and screenshots only in ignored output directories.
- Attach the Playwright HTML report or failure screenshot to each reported defect.
- Record the test-case ID, expected result, actual result, severity, priority, and environment in the bug report.
- Link each bug to the corresponding Test Case ID and requirements ID in the workbook or RTM.
