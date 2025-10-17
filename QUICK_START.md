# Quick Start Guide

Get the Event Dashboard running in under 5 minutes!

## Prerequisites

- Node.js 20+ installed
- npm 10+ installed
- Ticketmaster API key ([Get one free here](https://developer.ticketmaster.com))

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure API Key

Create `.env.local` file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Ticketmaster API key:

```env
NEXT_PUBLIC_TICKETMASTER_API_KEY=your_actual_api_key_here
```

## Step 3: Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Using Docker Instead?

```bash
# Make sure .env.local has your API key
docker-compose up --build
```

Access at [http://localhost:3000](http://localhost:3000)

## First Steps

1. **Search for Events**: Try searching for "concerts" or "NBA"
2. **Add Favorites**: Click the heart icon on any event
3. **Check Conflicts**: Visit the Favorites page to see conflict detection
4. **View Health**: Navigate to `/health` to verify API connectivity
5. **Read Docs**: Visit `/docs` for complete documentation

## Troubleshooting

### "Invalid API key" error
- Verify your API key is correct in `.env.local`
- Make sure the file is named exactly `.env.local` (not `.env`)
- Restart the development server after changing environment variables

### No events found
- Try a broader search (e.g., just "music" or "sports")
- Remove location filters
- Check the Health page to verify API connectivity

### Docker issues
- Ensure Docker is running
- Check that port 3000 is not already in use
- Verify `.env.local` exists with your API key

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check [SUBMISSION_NOTES.md](./SUBMISSION_NOTES.md) for technical details
- Explore the `/docs` page in the application for usage guide

## Need Help?

1. Visit `/health` to check system status
2. Review error messages in the browser console
3. Check the comprehensive README.md
4. Verify your Ticketmaster API key is valid

---

**Happy Event Browsing! 🎉**
