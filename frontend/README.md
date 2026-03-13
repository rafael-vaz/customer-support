# 💬 Customer Support Frontend

Web interface for the customer support system, enabling interaction via virtual assistant chat, information queries, and request tracking.

## 🚀 Technologies Used

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Assistant UI
- Google Generative AI
- Zustand, Zod, Lucide React

## 📁 Folder Structure

- `app/` — Pages, API routes, and main layout
- `components/` — Reusable components (UI and chat)
- `lib/` — Utilities

## 🔑 Environment Variables

Create a `.env` file in the frontend root with the following variables:

```
GOOGLE_GEN_AI_API_KEY=your_google_token
API_ENDPOINT=http://localhost:3333
```

- `GOOGLE_GEN_AI_API_KEY`: Google Generative AI API key
- `API_ENDPOINT`: Backend endpoint (adjust as needed)

## 🛠️ Installation & Running

1. Install dependencies:
   ```bash
   pnpm install
   # or npm install / yarn install
   ```
2. Configure the `.env.local` file as above.
3. Start the development server:
   ```bash
   pnpm dev
   ```
   Access: http://localhost:3000

## 📜 Useful Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build for production
- `pnpm start` — Start production server
- `pnpm format` — Format code with Biome
- `pnpm lint` — Lint check

## 🧩 Customization

- Edit components in `components/assistant-ui/` to customize the chat interface.
- To add more assistant-ui components:
  ```bash
  npx assistant-ui add
  ```

## 🔗 Main Files

- `app/assistant.tsx` — Sets up the chat runtime provider
- `app/api/chat/route.ts` — Chat API endpoint
- `components/assistant-ui/thread.tsx` — Main chat component

## ℹ️ Notes

- The chat uses Google AI and integrates with the backend to fetch real customer and purchase data.
