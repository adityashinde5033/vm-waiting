# Send Route Usage

## Endpoint

POST /send

## Description

Sends an email using Resend and also posts the same details to Google Apps Script.

## Required JSON Body

- to_email: Recipient email address
- name: Recipient name
- country: Country name

## Example Request (curl)

```bash
curl -X POST http://localhost:3000/send \
  -H "Content-Type: application/json" \
  -d '{
    "to_email": "delivered@resend.dev",
    "name": "Aditya",
    "country": "India"
  }'
```

## Example Success Response

```json
{
  "message": "Email and Google Apps Script call succeeded",
  "data": {
    "id": "xxxxxx"
  },
  "google_apps_script": {
    "status": "success",
    "statusCode": 200,
    "error": null
  }
}
```

## Example Success Response (Google Apps Script fails, email still sent)

```json
{
  "message": "Email sent successfully",
  "data": {
    "id": "xxxxxx"
  },
  "google_apps_script": {
    "status": "failed",
    "statusCode": 500,
    "error": "Google Apps Script returned status 500"
  }
}
```

## Example Error Response (missing fields)

```json
{
  "error": "Missing required fields: to_email, name, country"
}
```

## Environment Variables

Set these in .env:

- RESEND_API_KEY=your_resend_api_key
- RESEND_FROM_EMAIL=Acme <onboarding@resend.dev> (optional)
- GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbz4Wfllc4WjQaWsJIc7HbyJcMBDOuiYibj4dfl2vRxILeWOAR9Vg7xxeSqiqzazqzw/exec (optional; default is already set in code)
