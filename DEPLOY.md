# Deploying to Cloudflare Pages

Your YouTube Clone is now built as a static site, ready for deployment!

## Prerequisites
- A Cloudflare account (free).
- The `out` folder generated in your project directory (this contains your built website).

## Deployment Steps

1.  **Log in to Cloudflare Dashboard**: Go to [dash.cloudflare.com](https://dash.cloudflare.com) and log in.
2.  **Go to Workers & Pages**: In the sidebar, select **Workers & Pages**.
3.  **Create Application**: Click the **Create application** button.
4.  **Select Pages**: Click on the **Pages** tab.
5.  **Upload Assets**: Select **Upload assets**.
6.  **Project Name**: Give your project a name (e.g., `my-youtube-clone`).
7.  **Upload Folder**: Drag and drop the **`out`** folder from your project directory (`/Users/bennettwaisbren/Documents/yt-dummy/out`) into the upload area.
8.  **Deploy**: Click **Deploy Site**.

## That's it!
Cloudflare will give you a unique URL (e.g., `https://my-youtube-clone.pages.dev`).

### Important Note on Data
Since this app uses `localStorage` and `IndexedDB`:
- **Data is Local**: Videos you upload will ONLY be visible on the device/browser where you uploaded them.
- **Persistence**: Your data will persist as long as you don't clear your browser cache.
- **Sharing**: Other users visiting your site will see their own empty dashboard until they upload their own videos.
