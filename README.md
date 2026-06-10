**Breif about the project**

So the entry point is the login component wherein i have defined that it redirects back to login if not loggedin.

i am using the auth service to communicate with the mock dummyjson api and i am storing the response in the localstorage, i am using httpclient for this which outputs an observable which we can subscribe and pipe to. with pipes we can use map functions and tap functions. with subscribe we can proceed using the next property.

the app checks if i am loggedin and displays the header. the login is an observable which gives us null or the object and we can use the or operator in the html to provide the async behavior if null.

then we proceed to different operations in the dashboard, the dashboard provides us with three options, profile, products, and product details. 

with all of them i have used navigate to navigate to the pages, i have used a prompt function to get the number and use the parameter for the navigation of product link. all of them send the bearer token using the interceptor.

for the products i have modeled the data and set them using signals from subscribing to the observable (httpclient). i have another call which routes back to products/id which is clicked in the html.

screenshots
![Login](login.png)
![Dashboard](dashboard.png)
![Products](products.png)
![Product Details](product_details.png)
![Profile](profile.png)
