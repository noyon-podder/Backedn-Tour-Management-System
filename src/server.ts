/* eslint-disable no-console */
import { Server } from "http";

import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(envVars.DB_URL);

    console.log("Connected to MongoDB");

    server = app.listen(envVars.PORT, () => {
      console.log(`Server is running on port ${envVars.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();

//! SIGTERM signal handler
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: Shutting down the server...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

//! SIGINT signal handler
process.on("SIGINT", () => {
  console.log("SIGINT signal received: Shutting down the server...");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

//!Unhandled rejection error handler
process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejection Detected: Shutting down the server...", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});
// Promise.reject(new Error("This is an unhandled rejection error"));

//!UnCaught Exception error handler
process.on("uncaughtException", (err) => {
  console.log("uncaught Exception  Detected: Shutting down the server...", err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});

// throw new Error("This is an uncaught exception error");

/**
 * !SUMMARY OF SERVER ERROR HANDLERS
 * 1. Unhandled rejection error handler
 * 2. Uncaught exception error handler
 * 3. Signal termination handler
 */
