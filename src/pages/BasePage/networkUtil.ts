import { Page } from "@playwright/test";
import { getPage } from "./pageUtil";

/**
 * Runs a UI action and waits for the matching network response.
 * The listener is registered BEFORE the action so a fast response is not missed.
 */
export async function waitForResponseWithAction({
  requestUrlPathToMatch,
  uiAction,
  statusCode,
  requestMethod,
  page = getPage(),
}: {
  requestUrlPathToMatch: string;
  uiAction: () => Promise<unknown>;
  statusCode: number;
  requestMethod?: string;
  page?: Page;
}) {
  const responsePromise = page.waitForResponse(
    (resp) =>
      resp.url().includes(requestUrlPathToMatch) &&
      resp.status() === statusCode &&
      (!requestMethod || resp.request().method() === requestMethod),
  );
  await uiAction();
  return responsePromise;
}
