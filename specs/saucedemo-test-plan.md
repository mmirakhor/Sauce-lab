# SauceDemo Test Plan

## Application Overview

Browser-explored test plan for the live SauceDemo site. The plan covers login, inventory sorting and details, cart operations, checkout validation and completion, and menu behavior. All scenarios start from a fresh browser state unless an explicit prerequisite is stated.

## Test Scenarios

### 1. SauceDemo Web Application

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid standard-user login

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/.
    - expect: The page title is "Swag Labs".
    - expect: Username and Password fields and the Login button are visible.
    - expect: Accepted usernames and the password for all users are displayed.
  2. Enter "standard_user" in Username and "secret_sauce" in Password.
    - expect: Both fields contain the entered values.
  3. Click Login.
    - expect: The page navigates to https://www.saucedemo.com/inventory.html.
    - expect: The Products heading is visible.
    - expect: The six catalog products are visible.
    - expect: The cart button indicates that the cart is empty.

#### 1.2. Invalid login credentials

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Open the login page and enter "invalid_user" and "wrong_password".
    - expect: The fields accept the entered values.
  2. Click Login.
    - expect: The page remains on the login page.
    - expect: An alert reports "Epic sadface: Username and password do not match any user in this service".
    - expect: A Dismiss error button is available.
  3. Dismiss the error.
    - expect: The error alert disappears.
    - expect: The login form remains visible.

#### 1.3. Blank username and password validation

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Open the login page and leave both fields empty.
    - expect: The login form is visible.
  2. Click Login.
    - expect: An alert reports "Epic sadface: Username is required".
    - expect: The inventory page is not displayed.
  3. Dismiss the error, enter a username, clear the password, and submit.
    - expect: A password-required validation message is displayed rather than navigation to inventory.

#### 1.4. Locked-out user login

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Open the login page.
    - expect: The login form is displayed.
  2. Enter "locked_out_user" and "secret_sauce", then click Login.
    - expect: The page remains on the login page.
    - expect: An alert reports "Epic sadface: Sorry, this user has been locked out."

#### 1.5. Inventory sorting

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Log in as standard_user and verify the default Sort products selection.
    - expect: The default selection is "Name (A to Z)".
    - expect: All six products are displayed in their default order.
  2. Select "Name (Z to A)".
    - expect: The product list starts with Test.allTheThings() T-Shirt (Red) and ends with Sauce Labs Backpack.
    - expect: The sort combobox retains "Name (Z to A)".
  3. Select "Price (low to high)", then "Price (high to low)".
    - expect: Low-to-high has Sauce Labs Onesie at $7.99 before the higher-priced items.
    - expect: High-to-low has the $49.99 Fleece Jacket as the highest-priced item.
    - expect: Only the product order changes; product details remain intact.

#### 1.6. Product details and Back to products

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Log in as standard_user and open the details for Sauce Labs Backpack by clicking its image or name.
    - expect: The inventory details view for the backpack opens.
    - expect: The product name and description are shown and an Add to cart or Remove control is present.
  2. Click Back to products.
    - expect: The inventory page opens again.
    - expect: The previous sort selection is retained.

#### 1.7. Add and remove a product from inventory

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Log in as standard_user and leave the cart empty.
    - expect: The Cart button has no item count.
  2. Click Add to cart for Sauce Labs Backpack.
    - expect: The button changes to Remove.
    - expect: The Cart button shows 1 item.
  3. Click Remove for the backpack.
    - expect: The button changes back to Add to cart.
    - expect: The Cart button is empty again.
    - expect: No item count remains.

#### 1.8. Shopping cart contents and removal

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Log in, add Sauce Labs Backpack, and open the Cart button.
    - expect: The URL is /cart.html.
    - expect: The heading "Your Cart" is visible.
    - expect: The cart shows quantity 1, Sauce Labs Backpack, its description, and $29.99.
    - expect: Continue Shopping and Checkout buttons are visible.
  2. Click Remove for Sauce Labs Backpack.
    - expect: The backpack row disappears.
    - expect: The cart is empty.
    - expect: The cart badge is removed.
  3. Re-add the backpack and verify Continue Shopping.
    - expect: Continue Shopping returns to inventory.
    - expect: The cart retains the backpack and item count.

#### 1.9. Checkout blank information validation

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Add a product, open the cart, and click Checkout.
    - expect: Checkout: Your Information is displayed.
    - expect: First Name, Last Name, and Zip/Postal Code fields and Continue/Cancel buttons are visible.
  2. Leave all fields blank and click Continue.
    - expect: An alert reports "Error: First Name is required".
    - expect: The user remains on the checkout information page.
  3. Dismiss the error and test each missing field with a positive value in the other fields.
    - expect: Missing Last Name and missing postal code produce their respective required-field alerts.
    - expect: No navigation to the overview occurs until all three fields are populated.

#### 1.10. Checkout cancellation and return to inventory

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Add a product, open Checkout Your Information, and click Cancel.
    - expect: The cart page is displayed.
    - expect: The selected product remains in the cart.
  2. Click Continue Shopping from the cart.
    - expect: The inventory page is displayed.
    - expect: The cart count still reflects the selected product.

#### 1.11. Complete a valid order

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack to the cart and click Checkout.
    - expect: The Checkout Your Information form is displayed.
    - expect: The cart count is 1.
  2. Enter Jane in First Name, Doe in Last Name, and 12345 in Zip/Postal Code; click Continue.
    - expect: The Checkout: Overview page opens.
    - expect: The backpack, quantity 1, and $29.99 price are displayed.
    - expect: Payment is listed as SauceCard #31337.
    - expect: Shipping lists Free Pony Express Delivery.
    - expect: Item total is $29.99, tax is $2.40, and total is $32.39.
  3. Click Finish.
    - expect: Checkout: Complete! opens.
    - expect: "Thank you for your order!" is displayed.
    - expect: A Pony Express image and dispatch message are visible.
    - expect: The Cart button is empty.
    - expect: Back Home and Generate PDF order buttons are visible.
  4. Click Back Home.
    - expect: The inventory page opens.
    - expect: The cart is empty.

#### 1.12. Menu logout

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Log in as standard_user and open Open Menu.
    - expect: Navigation is available with All Items, Dynamic Catalog, About, Logout, and Reset App State.
    - expect: Close Menu is available.
  2. Click Logout.
    - expect: The login page opens.
    - expect: Username and Password fields are visible.
    - expect: The user is no longer on an authenticated inventory or checkout page.
  3. Attempt to return to /inventory.html directly.
    - expect: The protected inventory page does not remain accessible after logout; the app directs the user back to login or otherwise blocks inventory access.

#### 1.13. Reset app state and close menu

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. Log in, add one or more products, and open Open Menu.
    - expect: The menu opens without clearing the visible cart state yet.
  2. Click Reset App State.
    - expect: The cart is reset.
    - expect: Previously added items are no longer in the cart.
  3. Open the menu again and click Close Menu.
    - expect: The menu closes.
    - expect: The underlying inventory page remains usable.

#### 1.14. External and footer navigation

**File:** `tests/saucedemo.spec.ts`

**Steps:**
  1. On the inventory page, identify and activate footer social links.
    - expect: X, Facebook, and LinkedIn links have their labeled destinations.
    - expect: Each link opens the corresponding external resource or is otherwise handled by the browser without corrupting the inventory state.
  2. From the completion page, locate and activate Generate PDF order.
    - expect: The visible control is usable; the application initiates or displays the PDF order behavior without an application crash.
