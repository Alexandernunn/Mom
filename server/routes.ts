import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

const PAYPAL_BASE = "https://api-m.paypal.com";

async function getPayPalAccessToken(): Promise<string> {
  const clientId = process.env.VITE_PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("PayPal credentials not configured");
  }
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`PayPal token error: ${err}`);
  }
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Subscribers
  app.post(api.subscribers.create.path, async (req, res) => {
    try {
      const input = api.subscribers.create.input.parse(req.body);
      try {
        const subscriber = await storage.createSubscriber(input);
        res.status(201).json(subscriber);
      } catch (e) {
        if ((e as any).code === "23505") {
          return res.status(409).json({ message: "Email already subscribed" });
        }
        throw e;
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Applications
  app.post(api.applications.create.path, async (req, res) => {
    try {
      const input = api.applications.create.input.parse(req.body);
      const application = await storage.createApplication(input);
      res.status(201).json(application);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // PayPal — Create Order
  app.post("/api/paypal/create-order", async (req, res) => {
    try {
      const { amount, currency, description, shipping } = req.body as {
        amount: string;
        currency?: string;
        description: string;
        shipping?: {
          name: { full_name: string };
          address: {
            address_line_1: string;
            admin_area_2: string;
            admin_area_1: string;
            postal_code: string;
            country_code: string;
          };
        };
      };

      const accessToken = await getPayPalAccessToken();

      const purchaseUnit: Record<string, unknown> = {
        description,
        amount: {
          currency_code: currency || "USD",
          value: amount,
        },
      };

      if (shipping) {
        purchaseUnit.shipping = shipping;
      }

      const orderRes = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [purchaseUnit],
        }),
      });

      if (!orderRes.ok) {
        const err = await orderRes.text();
        console.error("PayPal create-order error:", err);
        return res.status(500).json({ message: "Failed to create PayPal order" });
      }

      const order = (await orderRes.json()) as { id: string };
      res.json({ id: order.id });
    } catch (err) {
      console.error("PayPal create-order:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // PayPal — Capture Order
  app.post("/api/paypal/capture-order", async (req, res) => {
    try {
      const { orderId } = req.body as { orderId: string };

      const accessToken = await getPayPalAccessToken();

      const captureRes = await fetch(
        `${PAYPAL_BASE}/v2/checkout/orders/${orderId}/capture`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!captureRes.ok) {
        const err = await captureRes.text();
        console.error("PayPal capture error:", err);
        return res.status(500).json({ message: "Failed to capture PayPal payment" });
      }

      const capture = await captureRes.json();
      res.json(capture);
    } catch (err) {
      console.error("PayPal capture:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
