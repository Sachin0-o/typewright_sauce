# QA Automation Framework (Playwright + TypeScript)

End-to-end UI testing framework targeting [SauceDemo](https://www.saucedemo.com) using Playwright and TypeScript.

# All The Test are on /test/ui
Automated testing are on tests/ui
            📦tests
             ┣📂ui
              ┣📂negative-test


API testing using Playwright are on test/api

            📦tests
             ┣📂api

API testing using PostMan are on postman/collection

            📦postman
             ┣📂collection


# Internship Report, Notes, Test Case, And Bug Report are on /docs 

# Setup

1. Install dependencies:

   npm init playwright@latest 
   npx playwright install 
   npx playwright test --project=chromium
   npx playwright test --project=firefox
   npx playwright show-report
