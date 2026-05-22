require('dotenv').config();
const express = require('express');
const https = require('https');
const { Resend } = require('resend');

const app = express();
const port = process.env.PORT || 3000;
const resend = new Resend(process.env.RESEND_API_KEY);
const googleAppsScriptUrl =
  process.env.GOOGLE_APPS_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbz4Wfllc4WjQaWsJIc7HbyJcMBDOuiYibj4dfl2vRxILeWOAR9Vg7xxeSqiqzazqzw/exec';

function postJson(url, payload) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const parsedUrl = new URL(url);

    const req = https.request(
      {
        protocol: parsedUrl.protocol,
        hostname: parsedUrl.hostname,
        path: `${parsedUrl.pathname}${parsedUrl.search}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
        },
      },
      (response) => {
        let responseBody = '';
        response.on('data', (chunk) => {
          responseBody += chunk;
        });
        response.on('end', () => {
          resolve({
            statusCode: response.statusCode || 500,
            body: responseBody,
          });
        });
      }
    );

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

app.use(express.json({ limit: '50kb' }));

app.post('/send', async (req, res) => {
  const { to_email, name, country } = req.body || {};

  if (!to_email || !name || !country) {
    return res.status(400).json({
      error: 'Missing required fields: to_email, name, country',
    });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [to_email],
      subject: `Welcome to KetoyVM, ${name}!`,
      html: `
        <p style="font-size:16px;line-height:1.6;color:#111111;margin:0;word-break:break-word;overflow-wrap:anywhere;">
          Thanks for contacting the Ketoy Support, your query: ${country} has been recorded, and our team will get back to you in 1-2 days.
        </p>
      `,
    });

    if (error) {
      return res.status(502).json({ error });
    }

    let googleAppsScript = {
      status: 'success',
      statusCode: 200,
      error: null,
    };

    try {
      const googleResponse = await postJson(googleAppsScriptUrl, {
        email: to_email,
        name,
        country,
      });

      if (googleResponse.statusCode < 200 || googleResponse.statusCode >= 400) {
        googleAppsScript = {
          status: 'failed',
          statusCode: googleResponse.statusCode,
          error: `Google Apps Script returned status ${googleResponse.statusCode}`,
        };
      }
    } catch (googleErr) {
      googleAppsScript = {
        status: 'failed',
        statusCode: null,
        error: googleErr.message,
      };
    }

    const message =
      googleAppsScript.status === 'success'
        ? 'Email and Google Apps Script call succeeded'
        : 'Email sent successfully';

    return res.status(200).json({
      message,
      data,
      google_apps_script: googleAppsScript,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Failed to send email',
      details: err.message,
    });
  }
});

app.post('/issue', async (req, res) => {
  const { email, name, query } = req.body || {};

  if (!email || !name || !query) {
    return res.status(400).json({
      error: 'Missing required fields: email, name, query',
    });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: ['aditya@ketoy.dev'],
      subject: `Issue Submission from ${name}`,
      html: `
        <p style="font-size:16px;line-height:1.6;color:#111111;margin:0 0 12px;"><strong>Name:</strong> ${name}</p>
        <p style="font-size:16px;line-height:1.6;color:#111111;margin:0 0 12px;"><strong>Email:</strong> ${email}</p>
        <p style="font-size:16px;line-height:1.6;color:#111111;margin:0;"><strong>Query:</strong> ${query}</p>
      `,
    });

    if (error) {
      return res.status(502).json({ error });
    }

    return res.status(200).json({ message: 'Issue submitted successfully', data });
  } catch (err) {
    return res.status(500).json({
      error: 'Failed to send issue email',
      details: err.message,
    });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
