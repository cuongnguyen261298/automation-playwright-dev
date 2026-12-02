import { APIRequestContext } from "@playwright/test";
import { generateNameWithUUID } from "../../utils/generateUtils";
import { env } from "../../core/env";

export interface CreatedResource {
  status: number;
  body: Record<string, unknown>;
}

/** API client for jsonplaceholder (no browser page needed). */
export class JsonPlaceHolder {
  readonly headers = { Accept: "application/json" };

  constructor(
    readonly request: APIRequestContext,
    readonly baseUrl = env.jsonPlaceholderUrl,
  ) {}

  private async post(
    resource: string,
    data: unknown,
  ): Promise<CreatedResource> {
    const response = await this.request.post(`${this.baseUrl}/${resource}`, {
      headers: this.headers,
      data,
    });
    return { status: response.status(), body: await response.json() };
  }

  /** Sends the requests in parallel instead of one after another. */
  async createUsers(numberOfUser: number) {
    return Promise.all(
      Array.from({ length: numberOfUser }, () =>
        this.post("users", {
          userId: generateNameWithUUID("userId"),
          name: generateNameWithUUID("name"),
          title: generateNameWithUUID("title"),
          agent: [
            { roles: "userSeat" },
            { module: "base" },
            {
              privileges: { canCreate: true, canEdit: true, canDelete: false },
            },
          ],
        }),
      ),
    );
  }

  async createTodos(numberOfTodo: number) {
    return Promise.all(
      Array.from({ length: numberOfTodo }, () =>
        this.post("todos", {
          userId: generateNameWithUUID("userId"),
          name: generateNameWithUUID("name"),
          title: generateNameWithUUID("title"),
          agent: [{ roles: "NULL" }, { module: "NULL" }],
          privileges: { canCreate: true, canEdit: true, canDelete: false },
        }),
      ),
    );
  }
}
