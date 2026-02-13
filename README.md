# Silent Server – Backend Debugging Assignment

## 📌 Overview

This project is a backend debugging challenge where the authentication flow was intentionally broken.

The objective was to fix the authentication system so that a user can:

1.  Login and receive a loginSessionId
2.  Verify OTP and receive a session cookie
3.  Exchange the session for a JWT access token
4.  Access a protected route using the JWT
5.  Receive a unique success_flag

### 🚀 How to Run the Project

`   npm install && npm start   `

Server runs at: `http://localhost:3000   `

## 🔍 Bugs Identified & Fixed

### 1️⃣ Logger Middleware Issue

#### ❌ Problem

The logger middleware did not call next().Because of this:

- Requests were logged
- But the request never reached the route handler
- The network request would hang indefinitely

#### ✅ Fix

Added next() at the end of the middleware: `  next();   `

This allowed Express to continue processing the request.

### 2️⃣ OTP Visibility Issue

#### ❌ Problem

The /auth/login endpoint generated an OTP but did not log the actual OTP value.This made it impossible to verify OTP during testing.

Original code:

```js
console.log(`[OTP] Session ${loginSessionId} generated`);
```

#### ✅ Fix

Updated the log to include the OTP:

```js
console.log(`[OTP] Session ${loginSessionId} generated: ${otp}`);
```

Now the OTP is visible in the server console for testing.

### 3️⃣ Token Endpoint Bug (Session Handling)

#### ❌ Problem

The /auth/token endpoint was reading the session from:

```js
req.headers.authorization;
```

However, after OTP verification, the session was stored in a cookie (session_token), not in the Authorization header.

This caused the endpoint to return:

```js
Unauthorized - valid session required
```

#### ✅ Fix

1.  Enabled cookie parser middleware:

```js
app.use(cookieParser());
```

1.  Updated the token endpoint to read from cookies:

```js
const sessionToken = req.cookies.session_token;
```

Now the server correctly reads the session from the cookie and generates a valid JWT.

## 🔐 Final Working Authentication Flow

#### Step 1: Login

- User sends email & password
- Server generates:
  - loginSessionId
  - 6-digit OTP (logged in console)

#### Step 2: Verify OTP

- User sends loginSessionId + otp
- Server validates:
  - Session exists
  - Not expired
  - OTP matches
- Server sets session_token cookie

#### Step 3: Generate JWT

- Server reads session_token cookie
- Creates signed JWT
- Returns access_token

#### Step 4: Access Protected Route

- User sends: `Authorization: Bearer`
- Middleware verifies JWT
- Server responds with:

```json
{
  "message": "Access granted",
  "user": { ... },
  "success_flag": "FLAG-..."
}
```

### As required by the assignment, this repository includes:

`output.txt`

#### This file contains:

- Terminal output of all four test commands:
  - Login
  - Verify OTP
  - Generate JWT
  - Access Protected Route

The final response clearly showing the generated success_flag.
This demonstrates that the full authentication flow works successfully.

### 🛠 Debugging Approach

To identify and fix issues:

- Used console logging to trace execution
- Inspected middleware execution order
- Checked cookie handling in requests
- Verified JWT signing and validation logic
- Tested endpoints using curl and Postman
- Checked server logs for errors

### 🧠 Key Concepts Demonstrated

- Express middleware flow
- Session management (in-memory)
- OTP authentication logic
- Cookie handling
- JWT generation & verification
- Error handling
- Debugging backend systems

### ✅ Assignment Status

✔ Authentication flow fully working✔ Session cookie properly created✔ JWT generated successfully✔ Protected route accessible✔ Success flag returned

**Author:** Devanshu Pandey
