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
                    Build Android apps that can be rewritten anytime.
                  </div>

                  <div style="margin-top:18px;font-size:17px;line-height:1.7;color:rgba(255,255,255,0.75);max-width:500px;">
                    Thank you for joining the KetoyVM waitlist and being part of the future of shipping mobile app updates.
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:48px;">
            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#111827;">
              Hey ${name} from ${country} 👋,
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              This is Aditya, Founder of Ketoy.
            </p>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              Thank you so much for showing interest in KetoyVM. We are building a new way for Android developers to ship updates, experiment faster, and change apps after install without waiting days for Play Store reviews.
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" style="margin:36px 0;">
              <tr>
                <td style="padding:28px;border:1px solid #e5e7eb;border-radius:18px;background-color:#fafafa;">
                  <div style="font-size:14px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;">
                    What makes KetoyVM different
                  </div>

                  <div style="font-size:16px;line-height:1.8;color:#374151;">
                    Push App updates instantly. Launch feature flags faster. Change onboarding flows, experiments, collaborations, seasonal themes, and product experiences without forcing users to wait for a new app release.
                  </div>
                </td>
              </tr>
            </table>

            <table cellpadding="0" cellspacing="0" style="margin:0 0 36px 0;">
              <tr>
                <td align="center" bgcolor="#111111" style="border-radius:14px;">
                  <a href="https://vm.ketoy.dev" target="_blank" style="display:inline-block;padding:16px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">
                    Explore KetoyVM
                  </a>
                </td>
              </tr>
            </table>

            <p style="margin:0 0 24px 0;font-size:17px;line-height:1.8;color:#374151;">
              You are currently on the waitlist while we get everything arranged for you. Once your setup is ready, we will personally reach out with the next steps.
            </p>

            <p style="margin:0 0 36px 0;font-size:17px;line-height:1.8;color:#374151;">
              We are still early, and we want to make sure every developer who joins gets the right onboarding experience.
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
              <div style="color:#6b7280;">Founder, Ketoy</div>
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
