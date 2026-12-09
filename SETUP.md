# Family Expense Manager — setup and publishing

This is a responsive React + TypeScript app with Supabase authentication and a family-scoped PostgreSQL schema. Currency is LKR. Demo figures shown before Supabase is configured are sample-only and are not saved.

## 1. Requirements
- A computer (Windows, macOS or Linux)
- Node.js 20 or newer
- A GitHub account
- A free Supabase account
- A Vercel account

## 2. Create the database
1. Create a project at https://supabase.com/.
2. Open **SQL Editor → New query**.
3. Copy all of `supabase/schema.sql` into the editor and run it.
4. Open **Project Settings → API**. Copy the Project URL and the publishable/anon key. Never use the `service_role` key in a browser app.

## 3. Configure the app
1. Extract this ZIP.
2. In the project folder, copy `.env.example` to a new file named `.env`.
3. Add your Supabase Project URL and publishable/anon key:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   ```
4. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite.

## 4. Publish with Vercel
1. Push the project folder to a **private GitHub repository**. Do not commit `.env`.
2. Sign in at https://vercel.com/ and choose **Add New → Project**.
3. Import the GitHub repository.
4. Add these Environment Variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy. Vercel will give you a public URL.

## 5. Create the first family
1. Open the deployed site.
2. Choose **Sign up**, enter your name, family name, email and password.
3. Confirm your email if Supabase email confirmation is enabled.
4. Important: the first signed-up account must create its family by calling the `create_my_family` RPC. The initial starter UI does not yet include the onboarding screen for this action, so complete that step from Supabase SQL Editor only if you understand the security implications, or ask for the next implementation step.

## Important current limitations
This is a starter implementation, not yet the finished full-featured product:
- Dashboard, transactions, income, savings, budgets, reports and settings screens are scaffolded.
- Transactions are wired to Supabase, but family onboarding/family_id selection and saving goals/budget create/edit flows still need to be completed before production use.
- The demo preview uses sample data in memory only. It is not a secure persistent family workspace.
- Do not enter real financial data until family onboarding, spouse invitation, family_id filtering and end-to-end RLS tests are completed.
- Never share your Supabase password, GitHub password, Vercel password, or service-role key in chat.
