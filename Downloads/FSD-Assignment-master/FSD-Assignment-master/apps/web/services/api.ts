const baseUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export async function api<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const isBrowser = typeof window !== "undefined";

  const token = isBrowser
    ? localStorage.getItem("accessToken")
    : null;

  const headers = new Headers(init.headers);

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
  });

  let body: ApiResponse<T>;

  try {
    body = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new Error("Invalid response from server.");
  }

  if (!response.ok) {
    if (response.status === 401 && isBrowser) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      window.location.href = "/login";
    }

    throw new Error(body?.message || "Something went wrong.");
  }

  return body.data;
}