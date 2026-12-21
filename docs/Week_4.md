**DAY-1 {MONDAY}**  
**What is an API?**

* It stands for Application Programming Interface.   
* It is a set of rules that lets pieces of software communicate with other software. 

**How the API works:**

* A client sends a request   
* API receives and interprets the request   
* A server accepts the request operation  
* API responds to the client mostly with JSON data. 

**What is HTTP?**  
It is a protocol. It stands for Hypertext Transfer Protocol.

It is used for communication between clients and servers.

**HTTP Methods** 

**GET:** It helps to receive data. Ex: Log in to a website  
**POST:** It helps in creating a new set of data. Ex: Creating a new user  
**PUT:** It is used to update or replace existing data. Ex: Replacing the user details  
**PATCH:** It is used for updating data partially. Ex: Changing a user’s name  
**DELETE:** It is used for deleting data. Ex: Deleting a user

**Headers and request bodies:**  
An HTTP header provides additional information about a request or response.  
**For example:**

* Type of data that is being sent.  
* Type of response the client accepts.  
* Whether the request by the client has authenticated credentials.

**Common HTTP Headers**

* Content-Type: Specifies the format of data being sent  
* Accept: Specifies acceptable response formats.  
* Authorization: Sends authentication credentials  
* User-Agent: Identifies the client software  
* Cookies: Send stored cookie information

**Request Body:**  
A request body contains the actual data you want to send to the server. 

For Example:  Creating a new student.

{  
   “name”: “Harry”,  
   “course”: “Information Technology”,  
   “age”: 25  
}

This JSON is the request body

The server receives the data and processes it accordingly 

**HTTP status codes**

It is a specific HTTP request that has been completed

1. **Informational responses: 100-199**  
2. **Successful responses: 200-299**  
   1. 200 OK  
   2. 201 Created  
   3. 202 Accepted  
   4. 203 Non-Authoritative Information  
   5. 204 No Content   
   6. 205 Reset Content  
3. **Redirection Message**  
4. **Client-side error 400-499**  
   1. 400 Bad Request  
   2. 401 Unauthorized   
   3. 402: Payment Required  
   4. 403: Forbidden   
   5. 404: Not Found  
   6. 408: Request Timeout  
   7. 422: Unprocessable Content  
5. **Server-side errors 500-599**  
   1. 500: Internal Server Error  
   2. 501 Not Implemented  
   3. 502: Bad Gateway  
   4. 503: Server is temporarily  unable to handle the request   
   5. 505: HTTP version not supported

