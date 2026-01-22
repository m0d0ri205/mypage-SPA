import puppeteer from "https://deno.land/x/puppeteer@16.2.0/mod.ts";

const TARGET_URL = Deno.env.get("TARGET_URL") || "http://localhost:8000";
const FLAG = await Deno.readTextFile(Deno.env.get("FLAG_FILE") || "./flag.txt");

interface VisitRequest {
  url: string;
}

async function visitPage(url: string): Promise<string> {
  console.log(`[Bot] Visiting: ${url}`);

  const browser = await puppeteer.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  });

  try {
    const page = await browser.newPage();

    // Set admin cookie with the flag
    await page.setCookie({
      name: "admin_session",
      value: FLAG.trim(),
      domain: new URL(TARGET_URL).hostname,
      path: "/",
      httpOnly: false,
    });

    // Set timeout for page load
    await page.goto(url, {
      waitUntil: "networkidle2",
      timeout: 10000,
    });

    // Wait a bit for any scripts to execute
    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`[Bot] Finished visiting: ${url}`);
    return "Page visited successfully";
  } catch (error) {
    console.error(`[Bot] Error visiting page: ${error}`);
    return `Error: ${error}`;
  } finally {
    await browser.close();
  }
}

// Simple HTTP server to receive visit requests
const server = Deno.serve({ port: 3000 }, async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  if (req.method === "POST" && new URL(req.url).pathname === "/visit") {
    try {
      const body: VisitRequest = await req.json();
      const { url } = body;

      // Validate URL
      if (!url || !url.startsWith(TARGET_URL)) {
        return new Response(
          JSON.stringify({ error: "Invalid URL. Must start with target URL." }),
          {
            status: 400,
            headers: {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
            },
          }
        );
      }

      // Visit the page asynchronously
      visitPage(url);

      return new Response(
        JSON.stringify({ message: "Bot will visit the URL shortly" }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify({ error: `Failed to process request: ${error}` }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }
  }

  return new Response(
    JSON.stringify({ error: "Not found" }),
    {
      status: 404,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
});

console.log(`[Bot] Admin bot server running on port 3000`);
console.log(`[Bot] Target URL: ${TARGET_URL}`);
