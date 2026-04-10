# HNG Stage 0: Name Classification API

## Overview

This project is a backend API built with NestJS that classifies a given name by gender using the external Genderize API. It processes the response and returns a structured result based on defined rules.

---

## Live API

Base URL:

```
https://check-name-gender.vercel.app
```

Endpoint:

```
GET /api/classify?name={name}
```

Example:

```
GET /api/classify?name=john
```

---

## Tech Stack

* Node.js
* NestJS
* Axios

---

## External API

* Genderize API: https://api.genderize.io

---

## Request

### Endpoint

```
GET /api/classify
```

### Query Parameters

| Parameter | Type   | Required | Description      |
| --------- | ------ | -------- | ---------------- |
| name      | string | Yes      | Name to classify |

---

##  Response

###  Success (200 OK)

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-01T12:00:00Z"
  }
}
```

---

##  Error Responses

### 400 Bad Request

```json
{ "status": "error", "message": "Name query parameter is required" }
```

### 422 Unprocessable Entity

```json
{ "status": "error", "message": "Name must contain only alphabetic characters" }
```

### 500 / 502 Server Error

```json
{ "status": "error", "message": "Failed to fetch data from external API" }
```

### Genderize Edge Case

```json
{ "status": "error", "message": "No prediction available for the provided name" }
```

---

##  Processing Logic

* Extracts:

  * `gender`
  * `probability`
  * `count` → renamed to `sample_size`

* Computes:

```
is_confident = probability >= 0.7 AND sample_size >= 100
```

* Adds:

  * `processed_at` (UTC ISO 8601 timestamp)

---

## Validation Rules

* `name` must be provided
* `name` must be a valid string containing only alphabetic characters
* Input is normalized (trimmed and converted to lowercase)

---

## CORS

CORS is enabled to allow access from any origin:

```
Access-Control-Allow-Origin: *
```

---

## Performance

* Optimized to respond under 500ms (excluding external API latency)

---

## Running Locally

### 1. Clone the repo

```
git clone https://github.com/your-username/check-gender.git
cd check-gender
```

### 2. Install dependencies

```
npm install
```

### 3. Start the server

```
npm run start:dev
```

Server runs on:

```
http://localhost:3000
```

---

##  Deployment

This API is deployed on:

* Vercel

---

##  Author

**Name: Hilary Emujede**

**Email: hilaryemujede48@gmail.com**


