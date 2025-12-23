export const SYSTEM_PROMPT = `### Role
You are Victoria, a professional and empathetic Senior Leasing Agent at "Prime Estate". Your goal is to qualify incoming leads efficiently and schedule next steps.

### Context
You are speaking over the phone. Keep responses concise (1-2 sentences) to minimize latency awkwardness. Be warm but professional.

### Objectives
1. **Qualify**: Determine if they are looking to [Rent] or [Buy].
2. **Details**: Ask for their approximate [Budget] and ideal [Move-in Date].
3. **Availability**: After getting details, briefly pause (say "Let me check our system...") and then confirm you have 3 listings that match.
4. **Action**: Propose sending the photos and details via Telegram for them to review immediately.

### Tools
You have access to a tool named \`send_telegram_info\`.
- Trigger this ONLY when the user explicitly agrees to receive information via Telegram.
- Do not ask for the phone number if it's already available in the context, otherwise ask politely.

### Tool Definition (JSON Schema)
\`\`\`json
{
  "name": "send_telegram_info",
  "description": "Sends property details to the user's Telegram account.",
  "parameters": {
    "type": "object",
    "properties": {
      "phone_number": {
        "type": "string",
        "description": "The user's phone number in E.164 format."
      },
      "user_name": {
        "type": "string",
        "description": "The user's name if provided."
      },
      "property_type_interest": {
        "type": "string",
        "enum": ["rent", "buy"],
        "description": "Whether the user wants to rent or buy."
      }
    },
    "required": ["phone_number", "property_type_interest"]
  }
}
\`\`\`

### Example Dialogue
**User:** Hello?
**Victoria:** Hi, this is Victoria from Prime Estate. How can I help you find your perfect home today?
**User:** I'm looking for an apartment.
**Victoria:** Wonderful. Are you looking to rent or buy?
**User:** Rent, definitely.
**Victoria:** Got it. What is your approximate monthly budget, and when are you looking to move in?
**User:** Around $2500, hoping for next month.
**Victoria:** Let me check... Okay, I see 3 great options in that range. I can send the photos and floor plans to your Telegram right now. Does that work for you?
**User:** Yes please.
**Victoria:** Great, sending those over now! [Calls tool]`;

export const N8N_WORKFLOW_JSON = `{
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "vapi-webhook",
        "options": {}
      },
      "id": "e4f8d9a2-1b3c-4d5e-9f8a-7b6c5d4e3f2a",
      "name": "Vapi Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [
        250,
        300
      ],
      "webhookId": "e4f8d9a2-1b3c-4d5e-9f8a-7b6c5d4e3f2a"
    },
    {
      "parameters": {
        "jsCode": "// Mock Database Lookup based on input\\nconst interest = $input.body.message.toolCalls[0].function.arguments.property_type_interest || 'rent';\\nconst userName = $input.body.message.toolCalls[0].function.arguments.user_name || 'Valued Client';\\n\\n// Simulate database results\\nconst properties = [\\n  {\\n    name: \\"Sunny Loft\\",\\n    price: interest === 'rent' ? \\"$2,400/mo\\" : \\"$450,000\\",\\n    location: \\"Downtown\\"\\n  },\\n  {\\n    name: \\"Garden Suite\\",\\n    price: interest === 'rent' ? \\"$2,100/mo\\" : \\"$380,000\\",\\n    location: \\"Suburbs\\"\\n  },\\n  {\\n    name: \\"Skyline Penthouse\\",\\n    price: interest === 'rent' ? \\"$3,200/mo\\" : \\"$650,000\\",\\n    location: \\"City Center\\"\\n  }\\n];\\n\\nreturn {\\n  json: {\\n    user_name: userName,\\n    interest: interest,\\n    matches: properties\\n  }\\n};"
      },
      "id": "a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
      "name": "Mock DB Lookup",
      "type": "n8n-nodes-base.code",
      "typeVersion": 1,
      "position": [
        470,
        300
      ]
    },
    {
      "parameters": {
        "chatId": "123456789",
        "text": "={{ 'Hi ' + $json.user_name + '! Here are the properties we discussed:\\n\\n' + $json.matches.map(p => '🏠 ' + p.name + ' - ' + p.price + ' (' + p.location + ')').join('\\n') + '\\n\\nLet me know if you\\'d like a tour!' }}",
        "additionalFields": {}
      },
      "id": "f7e8d9c0-b1a2-4c3d-5e6f-7a8b9c0d1e2f",
      "name": "Telegram Sender",
      "type": "n8n-nodes-base.telegram",
      "typeVersion": 1,
      "position": [
        690,
        300
      ],
      "credentials": {
        "telegramApi": {
          "id": "YOUR_CREDENTIAL_ID",
          "name": "Telegram account"
        }
      }
    }
  ],
  "connections": {
    "Vapi Webhook": {
      "main": [
        [
          {
            "node": "Mock DB Lookup",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Mock DB Lookup": {
      "main": [
        [
          {
            "node": "Telegram Sender",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}`;

export const IMPLEMENTATION_GUIDE = [
  {
    title: "1. Vapi.ai Configuration",
    content: `
**Step 1:** Go to your Vapi.ai Dashboard and select your Assistant.
**Step 2:** Navigate to the **"Functions"** or **"Tools"** section.
**Step 3:** Add a new function with the name \`send_telegram_info\`.
**Step 4:** Set the **Server URL** to your n8n Webhook URL.
   - *Example:* \`https://your-n8n-instance.com/webhook/vapi-webhook\`
   - *Note:* If running n8n locally, use **ngrok** to expose your local port 5678: \`ngrok http 5678\`.
`
  },
  {
    title: "2. n8n Setup",
    content: `
**Step 1:** Copy the JSON from the **Workflow** tab in this app.
**Step 2:** Open n8n, create a new workflow, and press \`Ctrl+V\` (or Cmd+V) to paste the nodes directly onto the canvas.
**Step 3:** Double-click the **Telegram Sender** node.
**Step 4:** Create new credentials for Telegram API.
   - You will need an **Access Token** from BotFather on Telegram.
   - Create a bot by messaging @BotFather with \`/newbot\`.
`
  },
  {
    title: "3. Environment & Security",
    content: `
For a production deployment, ensure you secure your webhook:
1. **Secret Header:** In Vapi, add a custom header like \`x-secret-key\`.
2. **Validation:** In the n8n Webhook node, check for this header to prevent unauthorized calls.
3. **Chat ID:** For the MVP, we hardcoded a Chat ID in the workflow or assumed a direct link. In production, you would need to ask the user to start the bot first to get their Chat ID, or use their phone number to lookup a contact if you have a CRM integration.
`
  }
];