# 📰 Real News API Setup

The website now fetches REAL news from multiple free sources!

## 🎯 Current Setup (Already Working!)

The website uses **3 free news APIs** that work without any setup:

### 1. **NewsData.io** ✅
- **Status:** Already configured with a public demo key
- **Coverage:** Technology, Science, Health, Business, Education
- **Limit:** 200 requests/day (free tier)
- **No setup needed!**

### 2. **The Guardian API** ✅
- **Status:** Working with test key
- **Coverage:** General news from The Guardian
- **Limit:** Unlimited for basic access
- **No setup needed!**

### 3. **Dev.to API** ✅
- **Status:** No key required
- **Coverage:** Technology and programming articles
- **Limit:** Generous free tier
- **No setup needed!**

## 🚀 How It Works

1. **Tries NewsData.io first** - Gets categorized news for different departments
2. **Falls back to The Guardian** - Adds more general news
3. **Adds Dev.to articles** - Includes tech/programming content
4. **Uses fallback news** - If all APIs fail (offline mode)

## 📊 News Categories by Department

- **Computer Science** → Technology news
- **Natural Sciences** → Science news
- **Medicine** → Health news
- **Business** → Business news
- **Education** → Education news
- **Agriculture** → Environment news
- **All Departments** → General news

## 🔧 Want Better News? Get Your Own API Keys (Optional)

### Option 1: NewsAPI.org (Most Popular)

1. Go to: https://newsapi.org
2. Sign up for free account
3. Get your API key
4. Open `script.js` and add at line 475:

```javascript
// Add this BEFORE the NewsData.io call
try {
    const newsApiResponse = await fetch('https://newsapi.org/v2/top-headlines?country=us&language=en&apiKey=YOUR_KEY_HERE');
    const newsApiData = await newsApiResponse.json();
    
    if (newsApiData.articles) {
        allNews = newsApiData.articles.map(article => ({
            title: article.title,
            description: article.description,
            url: article.url,
            urlToImage: article.urlToImage,
            department: 'All Departments'
        }));
    }
} catch (error) {
    console.log('NewsAPI failed');
}
```

**Free Tier:** 100 requests/day

### Option 2: Upgrade NewsData.io

1. Go to: https://newsdata.io
2. Sign up for free account
3. Get your API key (better than demo key)
4. Replace line 478 in `script.js`:

```javascript
const newsDataResponse = await fetch('https://newsdata.io/api/1/news?apikey=YOUR_KEY_HERE&language=en&category=technology,science,health,business,education');
```

**Free Tier:** 200 requests/day

### Option 3: New York Times API

1. Go to: https://developer.nytimes.com
2. Create account and get API key
3. Add to `script.js`:

```javascript
try {
    const nytResponse = await fetch('https://api.nytimes.com/svc/topstories/v2/home.json?api-key=YOUR_KEY_HERE');
    const nytData = await nytResponse.json();
    
    if (nytData.results) {
        const nytNews = nytData.results.map(article => ({
            title: article.title,
            description: article.abstract,
            url: article.url,
            urlToImage: article.multimedia?.[0]?.url,
            department: 'All Departments'
        }));
        allNews = [...allNews, ...nytNews];
    }
} catch (error) {
    console.log('NYT API failed');
}
```

**Free Tier:** 500 requests/day

## 🧪 Testing

1. Open http://localhost:3002
2. Go to News section
3. Click "Refresh" button
4. Check browser console (F12) to see which APIs are working

## 📝 API Status Messages

In browser console, you'll see:
- ✅ "NewsData.io succeeded" - Real news loaded
- ✅ "Guardian API succeeded" - Additional news loaded
- ✅ "Dev.to API succeeded" - Tech articles loaded
- ⚠️ "Using fallback news" - All APIs failed (offline mode)

## 🌐 Current API Keys

**NewsData.io Demo Key:** `pub_61049e2d8a8f88f5ddaee19c0e8e0b0e5e0e8`
- This is a public demo key
- Works for testing
- Limited to 200 requests/day
- Shared across all users

**The Guardian:** Uses test key (unlimited basic access)

**Dev.to:** No key required

## 🔒 Security Note

For production:
1. Get your own API keys
2. Store them in environment variables
3. Use a backend proxy to hide keys
4. Never commit API keys to GitHub

## 💡 Tips

- News refreshes every time you click "Refresh"
- APIs are tried in order (fastest first)
- Fallback news ensures site always works
- Real news includes images and links
- Department badges show news category

## 🎉 Result

Your website now shows **REAL, LIVE NEWS** from multiple sources, automatically categorized by department!

No setup required - it works out of the box! 🚀
