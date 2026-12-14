# 🌙 ShadowSphere

**An AI wellbeing companion. Log your mood, see your week at a glance, and talk things through with Shadow.**

🔗 **Live app:** [shadowsphere.netlify.app](https://shadowsphere.netlify.app)

---

## ✨ Features

- **Mood check-ins:** log how you feel (Great → Awful) with an optional note.
- **Insights:** a weekly mood chart, your latest check-in and your last used tool.
- **ShadowChat:** a calm AI companion (OpenAI) that remembers your conversation.
- **Wellbeing tools:** guided breathing, reflection prompts and 5-4-3-2-1 grounding.
- **Real accounts:** sign up and log in from any device; your data stays saved.
- **Safety first:** if someone mentions self-harm or danger, Shadow responds with care and points to Lifeline (13 11 14) and 000. The chat screen also shows that Shadow is not a substitute for professional help.

## 🛠 Tech stack

| Layer | Technology |
|---|---|
| Front end | React Native, Expo (web export) |
| Back end | Netlify Functions (serverless Node.js) |
| Database | Neon (serverless PostgreSQL) |
| Auth | bcrypt password hashing, JWT tokens |
| AI | OpenAI Responses API (`gpt-4.1-mini`) |
| Hosting | Netlify, deployed automatically from GitHub |

## 🧱 How it works

```
React Native app  ──HTTPS──►  Netlify Functions  ──►  Neon Postgres
                                   │
                                   └──►  OpenAI API
```

- The app never holds the OpenAI key. Only the server-side functions do.
- Each request carries a JWT; functions check it before reading or writing data, so users only ever see their own moods and chats.
- Before each reply, the chat function loads the user's recent messages from the database so Shadow keeps the conversation's context.

### API endpoints (`/.netlify/functions/…`)

| Function | Method | Purpose |
|---|---|---|
| `signup` | POST | Create an account (password hashed with bcrypt) |
| `login` | POST | Check credentials, return a JWT |
| `data` | GET | Load the user, recent moods, chat history and last tool |
| `moods` | POST | Save a mood check-in |
| `tools` | POST | Record a wellbeing tool use |
| `chat` | POST | Send a message to Shadow, save both sides |

## 🚀 Run it locally

**You need:** Node.js 20+, a free [Neon](https://neon.com) database and an [OpenAI API key](https://platform.openai.com).

1. **Clone and install**
   ```bash
   git clone https://github.com/Rajansharma995/ShadowSphere.git
   cd ShadowSphere
   npm install
   ```

2. **Create the database tables.** Open the Neon SQL Editor, paste in `db/schema.sql` and run it.

3. **Add your secrets.** Copy `.env.example` to `.env` and fill it in:
   ```
   OPENAI_API_KEY=your-openai-key
   DATABASE_URL=your-neon-connection-string
   JWT_SECRET=a-long-random-string   # make one with: openssl rand -hex 32
   ```

4. **Start the app with its functions**
   ```bash
   npx netlify dev
   ```
   Open **http://localhost:8888**.

## 📁 Project structure

```
App.js                  App shell, login state, tab navigation
screens/                Home, Mood Log, ShadowChat, Insights, Tools, Profile, Login, Signup
theme/                  Colours and fonts
utils/api.js            Calls the Netlify functions, stores the login token
netlify/functions/      Serverless API: signup, login, data, moods, tools, chat
netlify/lib/            Shared database, auth and response helpers
db/schema.sql           Database tables
```

## 🗺 Roadmap

- [ ] Give Shadow memory of mood logs so it can notice patterns over time
- [ ] Weekly mood summary written by AI
- [ ] Native iOS and Android builds with Expo EAS

## ⚠️ Disclaimer

ShadowSphere is a portfolio project and is not a medical or crisis service. If you are in Australia and need support, call **Lifeline on 13 11 14** or text **0477 13 11 14**. In an emergency, call **000**.

---

Built by **Rajan Sharma** · [GitHub](https://github.com/Rajansharma995)
