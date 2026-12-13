
/**
 * Tasfia Jannat - Test API
 * Created by: Bipul Sheikh
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    if (request.method !== "GET") {
      return Response.json({
        success: false,
        error: "Method Not Allowed"
      }, { status: 405, headers });
    }

    // API Home
    if (url.pathname === "/") {
      return Response.json({
        success: true,
        name: "Tasfia Jannat API",
        message: "API is working!",
        version: "1.0.0",
        created_by: "Bipul Sheikh",
        endpoints: [
          "/api/status",
          "/api/test"
        ]
      }, { headers });
    }

    // Status API
    if (url.pathname === "/api/status") {
      return Response.json({
        success: true,
        status: "online",
        server: "Cloudflare Workers",
        timestamp: new Date().toISOString()
      }, { headers });
    }

    // Test API
    if (url.pathname === "/api/test") {
      return Response.json({
        success: true,
        message: "Hello! Your API is working perfectly.",
        test: "passed",
        developer: "Bipul Sheikh"
      }, { headers });
    }

    // 404
    return Response.json({
      success: false,
      error: "Endpoint not found"
    }, { status: 404, headers });
  }
};
