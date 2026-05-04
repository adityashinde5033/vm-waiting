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

app.use(express.json());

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
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6;padding:50px 20px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <tr>
    <td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.08);">
        
        <tr>
          <td style="padding:0;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#111111 0%,#1f2937 100%);">
              <tr>
                <td style="padding:50px 48px 42px 48px;">
                  <div style="font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,0.6);margin-bottom:18px;">
                    KetoyVM Early Access
                  </div>

                  <div style="font-size:38px;line-height:1.1;font-weight:700;color:#ffffff;max-width:480px;">
                    Your personal invite to KetoyVM.
                  </div>

                  <div style="margin-top:18px;font-size:17px;line-height:1.7;color:rgba(255,255,255,0.75);max-width:500px;">
                    Let’s get you set up with early access and walk through how it all works.
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:48px;">
            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#111827;">
              Hello ${name} 👋,
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              Thank you so much for showing interest in early access of KetoyVM 🙌
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              I’m Aditya, the creator behind KetoyVM.
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              I’d love to personally invite you to our early access program. We’re building a new way for Android developers to ship updates faster, run experiments seamlessly, and modify apps after install without waiting days for Play Store reviews.
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              Before we get you started, I’d like to have a quick 20-minute call with you. This will be a casual session where I’ll:
            </p>

            <ul style="margin:0 0 28px 18px;padding:0;font-size:16px;line-height:1.8;color:#374151;">
              <li>Walk you through KetoyVM and how it works</li>
              <li>Help you get clarity on setup and usage</li>
              <li>Learn more about you and how you’re planning to use it</li>
            </ul>

            <table cellpadding="0" cellspacing="0" style="margin:0 0 22px 0;">
              <tr>
                <td align="center" bgcolor="#111111" style="border-radius:14px;">
                  <a href="https://calendar.app.google/NwdtXo4fsuiRmvuz9" target="_blank" style="display:inline-block;padding:16px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">
                    Pick a time for our call
                  </a>
                </td>
              </tr>
            </table>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              You can pick a time that works best for your timezone, and we’ll connect:
              <a href="https://calendar.app.google/NwdtXo4fsuiRmvuz9" target="_blank" style="color:#111111;text-decoration:none;">calendar.app.google/NwdtXo4fsuiRmvuz9</a>
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              Also, here’s the GitHub repo for KetoyVM:
              <a href="https://github.com/ketoyDev/KetoyVM" target="_blank" style="color:#111111;text-decoration:none;">github.com/ketoyDev/KetoyVM</a>
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              Please give the repo a star, and we always welcome open source contributions.
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              Looking forward to meeting you!
            </p>

            <p style="margin:0 0 36px 0;font-size:17px;line-height:1.8;color:#374151;">
              Thanks again for your interest 😊
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:36px;">
              <tr>
                <td style="padding:28px;background-color:#f9fafb;border-radius:18px;border:1px solid #e5e7eb;">
                  <div style="font-size:15px;font-weight:600;color:#111827;margin-bottom:12px;">
                    One quick question
                  </div>

                  <div style="font-size:16px;line-height:1.8;color:#4b5563;">
                    What brought you to KetoyVM, and how are you planning to try it?
                  </div>

                  <div style="margin-top:12px;font-size:16px;line-height:1.8;color:#4b5563;">
                    Just hit reply and let me know. I read and reply to every email personally.
                  </div>
                </td>
              </tr>
            </table>

            <div style="font-size:17px;line-height:1.8;color:#111827;">
              <div style="font-weight:600;">Aditya</div>
              <div style="color:#6b7280;">Founder, Ketoy.</div>
            </div>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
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

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
