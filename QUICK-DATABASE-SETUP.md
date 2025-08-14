# Quick Database Setup for GymBuddy

## 🚀 Fastest Option: Neon (Free PostgreSQL)

1. **Go to [neon.tech](https://neon.tech)**
2. **Click "Sign Up" (free account)**
3. **Create a new project:**
   - Project name: `gymbuddy`
   - Region: Choose closest to you
   - PostgreSQL version: 15 (default)
4. **Copy the connection string** (looks like this):
   ```
   postgresql://username:password@ep-xxx-xxx.us-east-1.aws.neon.tech/gymbuddy?sslmode=require
   ```

## 📝 Update Your Environment

1. **Open your `.env` file** (in the GymBuddy folder)
2. **Replace the DATABASE_URL line** with your Neon connection string:
   ```env
   DATABASE_URL=postgresql://your-neon-connection-string-here
   ```

## 🏃‍♂️ Run the Application

After setting up the database:

```bash
# 1. Set up database tables
npm run db:push

# 2. Add sample data (optional)
npm run db:seed

# 3. Start the application
npm run dev
```

## 🌐 Alternative: Supabase (Also Free)

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings > Database
4. Copy the connection string
5. Use it as your DATABASE_URL

## 💡 Why You Need a Database

GymBuddy stores:
- User profiles and authentication
- Workout partner matches
- Chat messages
- Meal preferences
- Sponsor information

The memory storage I created is just for testing - it doesn't persist data between server restarts.

## 🔧 Troubleshooting

If you get connection errors:
1. Make sure the DATABASE_URL is correct
2. Check that your database allows connections
3. Verify SSL settings (add `?sslmode=require` if needed)

## 📞 Need Help?

If you run into issues, I can help you:
1. Set up the database
2. Configure the connection
3. Debug any errors

Just let me know which option you choose!


