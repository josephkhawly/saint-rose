import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://6389d8f180f2d13d3291839831b9baf3@o4512301974421504.ingest.us.sentry.io/4512303228190720",
  enabled: process.env.NODE_ENV === "production",

  tracesSampleRate: 1,

  dataCollection: {
    userInfo: false,
    graphQL: { document: false, variables: false },
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    httpBodies: [],
    httpHeaders: { deny: ["forwarded", "-ip", "remote-", "via", "-user", "referer"] },
    cookies: false,
    urlQueryParams: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
  },
});
