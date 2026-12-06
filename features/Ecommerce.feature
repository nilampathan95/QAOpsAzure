Feature:Ecommerce Validation

Scenario: Placing the order

Given a login to Ecommerce application with "nilampathan95@gmail.com" and "8DVXtc5Ck$6Vz*g"
When Add "ZARA COAT 3" to cart
Then Verify "ZARA COAT 3" is displayed in the cart
When Enter valid details and place the order
Then Verify order present in the Orderhistory
