# Chatbot Database User Config

Using dedicated user for chatbot pooler access:

- **User**: `chatbot`
- **Password**: `ChatBot123`
- **Connection String**: `postgresql://chatbot.kukmshbkzlskyuacgzbo:ChatBot123@aws-0-us-east-1.pooler.supabase.com:5432/postgres`

This bypasses any encoding issues with the default `postgres` user password.

