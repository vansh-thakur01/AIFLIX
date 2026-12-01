import { AI_MODEL_GROUPS, AI_TIMEOUT_MS } from "../constants";

const SYSTEM_PROMPT =
  'You are a movie recommendation bot. Reply with only a JSON object, no prose and no code fences, in exactly this shape: {"movies":["The Nice Guys","21 Jump Street"]}. Give at most 20 titles, spelled exactly as they appear on The Movie Database (TMDb), without years.';

const requestMovies = async (query, models) => {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + import.meta.env.VITE_OPENROUTER_API_KEY,
      "HTTP-Referer": window.location.origin,
      "X-Title": "AIFLIX",
    },
    body: JSON.stringify({
      models,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: query },
      ],
    }),
  });

  const data = await res.json();
  // OpenRouter can report a provider failure in the body of a 200 response.
  if (!res.ok || data.error) {
    throw new Error(`OpenRouter ${res.status}: ${data.error?.message}`);
  }

  // Free models sometimes wrap the JSON in extra text, so keep only the object itself.
  const content = data.choices?.[0]?.message?.content ?? "";
  const { movies } = JSON.parse(
    content.slice(content.indexOf("{"), content.lastIndexOf("}") + 1)
  );
  if (!Array.isArray(movies)) throw new Error("AI reply has no movies list");

  return { movies: movies.filter((name) => typeof name === "string") };
};

export const askAI = async (query) => {
  let lastError;

  for (const models of AI_MODEL_GROUPS) {
    try {
      return await requestMovies(query, models);
    } catch (err) {
      console.error("error in askAi", models, err);
      lastError = err;
    }
  }

  throw lastError;
};
