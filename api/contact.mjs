function sendJson(res, statusCode, data) {
  return res.status(statusCode).json(data);
}

function clean(value) {
  return String(value ?? "").trim();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  // Only accept POST requests.
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");

    return sendJson(res, 405, {
      success: false,
      message: "Method not allowed.",
    });
  }

  // Reject cross-origin browser submissions.
  const origin = req.headers.origin;
  const forwardedHost = req.headers["x-forwarded-host"];
  const requestHost = String(
    forwardedHost || req.headers.host || ""
  )
    .split(",")[0]
    .trim();

  if (origin && requestHost) {
    try {
      const originHost = new URL(origin).host;

      if (originHost !== requestHost) {
        return sendJson(res, 403, {
          success: false,
          message: "Invalid request origin.",
        });
      }
    } catch {
      return sendJson(res, 403, {
        success: false,
        message: "Invalid request origin.",
      });
    }
  }

  try {
    // Vercel normally parses JSON request bodies automatically.
    const body =
      typeof req.body === "string"
        ? JSON.parse(req.body)
        : req.body || {};

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return sendJson(res, 400, {
        success: false,
        message: "Invalid form submission.",
      });
    }

    // Honeypot: silently ignore likely spam submissions.
    if (clean(body.website)) {
      return sendJson(res, 200, {
        success: true,
        message: "Your message was sent successfully.",
      });
    }

    const name = clean(body.name);
    const email = clean(body.email);
    const phone = clean(body.phone);
    const message = clean(body.message);

    // Validate required fields.
    if (!name || !email || !phone || !message) {
      return sendJson(res, 400, {
        success: false,
        message: "Please complete all required fields.",
      });
    }

    // Validate field lengths.
    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      message.length > 5000
    ) {
      return sendJson(res, 400, {
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Basic email validation.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return sendJson(res, 400, {
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Read private environment variables.
    const appsScriptUrl = process.env.APPS_SCRIPT_URL;
    const appsScriptSecret = process.env.APPS_SCRIPT_SECRET;

    if (!appsScriptUrl || !appsScriptSecret) {
      console.error("Contact API environment variables are missing.");

      return sendJson(res, 500, {
        success: false,
        message: "The contact service is not configured correctly.",
      });
    }

    // Verify that the configured URL is an HTTPS Apps Script deployment.
    let scriptUrl;

    try {
      scriptUrl = new URL(appsScriptUrl);
    } catch {
      return sendJson(res, 500, {
        success: false,
        message: "The contact service URL is invalid.",
      });
    }

    if (
      scriptUrl.protocol !== "https:" ||
      scriptUrl.hostname !== "script.google.com" ||
      !scriptUrl.pathname.startsWith("/macros/s/") ||
      !scriptUrl.pathname.endsWith("/exec")
    ) {
      return sendJson(res, 500, {
        success: false,
        message: "The configured Apps Script URL is invalid.",
      });
    }

    // Apps Script reads these values through e.parameter.
    const params = new URLSearchParams({
      secret: appsScriptSecret,
      name,
      email,
      phone,
      message,
      website: "",
    });

    // Keep the upstream request within a short timeout.
    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 8000);

    try {
      const appsScriptResponse = await fetch(scriptUrl.toString(), {
        method: "POST",
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: params.toString(),
        redirect: "follow",
        signal: controller.signal,
      });

      const responseText = await appsScriptResponse.text();

      let appsScriptResult;

      try {
        appsScriptResult = JSON.parse(responseText);
      } catch {
        console.error(
          "Apps Script returned a non-JSON response."
        );

        return sendJson(res, 502, {
          success: false,
          message: "The email service returned an unexpected response.",
        });
      }

      if (
        !appsScriptResponse.ok ||
        !appsScriptResult ||
        appsScriptResult.success !== true
      ) {
        const errorCode = appsScriptResult?.code;

        const statusCode =
          errorCode === "RATE_LIMIT"
            ? 429
            : errorCode === "VALIDATION"
              ? 400
              : 502;

        return sendJson(res, statusCode, {
          success: false,
          message:
            errorCode === "RATE_LIMIT"
              ? "Please wait before submitting another message."
              : appsScriptResult?.message ||
                "Unable to send your message. Please try again later.",
        });
      }

      return sendJson(res, 200, {
        success: true,
        message:
          appsScriptResult.message ||
          "Your message was sent successfully.",
      });
    } finally {
      clearTimeout(timeoutId);
    }
  } catch (error) {
    console.error("Contact API error:", error);

    if (error.name === "AbortError") {
      return sendJson(res, 504, {
        success: false,
        message: "The email service took too long to respond. Please try again.",
      });
    }

    return sendJson(res, 500, {
      success: false,
      message: "Something went wrong while sending your message.",
    });
  }
}