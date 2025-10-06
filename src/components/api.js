const BASE_URL = "https://tad-worker.thatagentdominique.workers.dev/run";

export async function callWorker(action, payload = {}) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "TAD_TOKEN_9rZ3wK1Q5u7Y" // Replace with your actual WORKER_TOKEN
    },
    body: JSON.stringify({ action, payload })
  });

  const data = await res.json();
  return data;
}
