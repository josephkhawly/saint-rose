import * as Sentry from "@sentry/nextjs";
import { initBotId } from 'botid/client/core'

initBotId({
  protect: [
    {
      path: '/careers',
      method: 'POST',
    },
  ],
})

Sentry.init({
  dsn: "https://6389d8f180f2d13d3291839831b9baf3@o4512301974421504.ingest.us.sentry.io/4512303228190720",
  enabled: process.env.NODE_ENV === "production",

  tracesSampleRate: 1,

  replaysSessionSampleRate: 0.1,

  replaysOnErrorSampleRate: 1.0,

  integrations: [Sentry.replayIntegration()],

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

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
