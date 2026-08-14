# Architecture

Browser -> React/Vite client -> Express API -> MongoDB
                                  -> Redis/BullMQ -> Certificate worker -> PDF/object storage
                                  -> AI assistant service -> local NLP recommendation engine

The API is the authorization boundary. Media upload requests require Instructor/Admin roles. Enrollment uses a compound uniqueness constraint to prevent duplicates. Completion at 100% emits a certificate job; the worker creates the PDF asynchronously and persists its URL.
