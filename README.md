# Themba Chatbot Proxy (Render-ready)

This repository contains a small Node.js proxy that forwards chat messages from your website to OpenAI's Chat API using the **gpt-4o-mini** model. It's ready to be deployed on Render.

## Files
- `server.js` - Express server proxy
- `package.json` - Node package metadata and start script

## How it works
Your website sends POST requests to this proxy with a JSON body:
```json
{ "messages": [{ "role":"user", "content":"Hello" }, ...] }
```

The proxy ensures a system prompt (Sauni persona) is present, forwards the request to OpenAI, and returns:
```json
{ "reply": "AI response text here" }
```

## Deployment (Render.com)

1. Create a GitHub repository and push this folder (`sauni-chatbot-proxy`) to it.

2. Sign in to https://render.com and click **New + → Web Service**.

3. Select your GitHub repo, choose the branch, and configure:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

4. Add an environment variable:
   - Key: `OPENAI_API_KEY`
   - Value: *your OpenAI API key* (from https://platform.openai.com/account/api-keys)

5. Deploy. After successful deploy you'll get a URL like:
```
https://sauni-chatbot-proxy.onrender.com
```

## Client-side snippet (paste into Olitt HTML block)
Replace `YOUR_PROXY_URL_HERE` with your Render URL:

```html
<script>
async function sendToSauni(messages) {
  const res = await fetch("https://YOUR_PROXY_URL_HERE", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages })
  });
  return res.json();
}
</script>
```

## Front-end example (simple chat widget)
Use this front-end HTML on your Olitt page and set the proxy URL accordingly (replace in the file `chatbot.html` or paste into Olitt):

```html
<!-- minimal front-end: greeting, user input, and context -->
<!-- See the provided front-end HTML from the assistant (the version with context memory). -->
```

## Persona & Greeting
This proxy injects a friendly persona system prompt:
> "You are Sauni, a friendly assistant for the SauniHub website. Keep answers short, helpful, and conversational. Greet users warmly."

You can edit that system prompt in `server.js`.

## Notes & Security
- **Never** commit your `OPENAI_API_KEY` to source control.
- Use Render's environment variables (or any hosting env var mechanism) to store secrets.
- If you expect heavy traffic, consider rate-limiting, caching, and cost controls.

## Need help?
If you'd like, I can:
- Create the GitHub repository for you (provide a repo name), or
- Walk you through connecting the repo to Render step-by-step.
