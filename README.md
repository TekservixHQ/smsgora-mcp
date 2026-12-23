# SMS Gora SMS Gateway: MCP server

SMS Gora SMS Gateway sends texts through an Android phone you already own, using its SIM card. This package connects it to apps that speak MCP (Model Context Protocol), so you can ask for a message in plain words:

> Text +14155550123 that the parcel is ready, then tell me when it is delivered.

You need a Tekservix account with a paired phone, an API key and Node.js 18 or newer. Create one in the SMS Gora dashboard under API keys: https://tekservix.com/smsgora/app/

## Set it up

### Claude Desktop

Open the settings file, add the block below and restart the app. On Windows the file is `%APPDATA%\Claude\claude_desktop_config.json`, on a Mac `~/Library/Application Support/Claude/claude_desktop_config.json`.

```json
{
  "mcpServers": {
    "smsgora": {
      "command": "npx",
      "args": [
        "-y",
        "smsgora-mcp"
      ],
      "env": {
        "SMSGORA_API_KEY": "sgk_your_key"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add --env SMSGORA_API_KEY=sgk_your_key --transport stdio smsgora -- npx -y smsgora-mcp
```

### VS Code with GitHub Copilot

Put this in `~/.copilot/mcp-config.json`. Don't save a real key in a file you share with a team.

```json
{
  "mcpServers": {
    "smsgora": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "smsgora-mcp"
      ],
      "env": {
        "SMSGORA_API_KEY": "sgk_your_key"
      }
    }
  }
}
```

### OpenAI Codex

```bash
codex mcp add smsgora --env SMSGORA_API_KEY=sgk_your_key -- npx -y smsgora-mcp
```

### Gemini CLI

Same block as Claude Desktop, in `~/.gemini/settings.json`.

### Zed

In `settings.json`:

```json
{
  "context_servers": {
    "smsgora": {
      "command": "npx",
      "args": [
        "-y",
        "smsgora-mcp"
      ],
      "env": {
        "SMSGORA_API_KEY": "sgk_your_key"
      }
    }
  }
}
```

Your app isn't here? The [full guide](https://tekservix.com/smsgora/docs/mcp) covers Cursor, Cline, JetBrains, n8n and others. ChatGPT and Claude on the web don't need this package: they connect to `https://tekservix.com/smsgora/mcp` with a sign-in.

## What it can do

| Tool | Use |
|---|---|
| `smsgora_send_sms` | Send an SMS |
| `smsgora_get_message` | Check one SMS |
| `smsgora_get_batch` | Check a group send |
| `smsgora_list_messages` | List SMS |
| `smsgora_list_replies` | Read received SMS |
| `smsgora_cancel_message` | Cancel an SMS |
| `smsgora_list_phones` | List phones |
| `smsgora_get_account` | Plan and usage |

## Who presses send

A message goes to a real person and your operator charges the SIM, so check it first. When your app supports questions from MCP servers, you'll see the number and the full text and have to accept. Other apps show their own approval window instead. Keep that window on for `smsgora_send_sms`; if you choose "always allow", messages can leave without you seeing them.

Texts you receive are written by strangers. They're marked that way for the app, but no marking is perfect. If you only want to read messages, turn on read only mode and nothing can be sent.

## Settings

| Variable | Default | Meaning |
|---|---|---|
| `SMSGORA_API_KEY` | none | Your API key. Required. |
| `SMSGORA_READ_ONLY` | off | `1` removes every tool that sends or cancels. |
| `SMSGORA_CONFIRM` | on | `off` skips our question before sending. |
| `SMSGORA_MAX_RECIPIENTS` | 50 | Most numbers in one send, up to 1000. |
| `SMSGORA_TIMEOUT_MS` | 30000 | How long to wait for an answer. |

## If something goes wrong

- **401**: the key is wrong or was deleted. Keys start with `sgk_`.
- **402**: the trial or plan has ended.
- **409**: no phone is paired, or sending is switched off for it.
- **"The message may already be in the queue"**: the answer came too late. Look at the message list before you send it again.

Your key stays on your computer and is only sent to tekservix.com. Plan and trial limits are the same as for the API.

[Website](https://tekservix.com/smsgora/) · [Setup for every AI app](https://tekservix.com/smsgora/docs/mcp) · [API documentation](https://tekservix.com/smsgora/docs/) · support@tekservix.com

MIT license
