from playwright.sync_api import sync_playwright, expect

def run_verification():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        try:
            page.goto("http://localhost:5173/login", timeout=60000)

            # Wait for the login form to be visible
            login_form = page.locator(".login-form")
            expect(login_form).to_be_visible(timeout=30000)

            # Check for the "Login" heading
            heading = page.get_by_role("heading", name="Login")
            expect(heading).to_be_visible()

            # Take a screenshot
            page.screenshot(path="jules-scratch/verification/login_page.png")
            print("Screenshot taken successfully.")

        except Exception as e:
            print(f"An error occurred: {e}")
            # Save a screenshot even if it fails to see what's on the page
            page.screenshot(path="jules-scratch/verification/error_screenshot.png")

        finally:
            browser.close()

if __name__ == "__main__":
    run_verification()