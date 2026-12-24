# Turning on Roblox sign-in

## 1. Put Forge online (HTTPS)
Deploy this project (it is already configured for Vercel). Note the address, e.g. `https://your-forge.vercel.app`.

## 2. Register a Roblox OAuth app
Your Roblox account must be ID verified to register one (13+, government ID).

1. Open https://create.roblox.com/dashboard/credentials?activeTab=OAuthTab and choose **Create App**.
2. Scopes: `openid` and `profile`.
3. Redirect URL: `https://your-forge.vercel.app/api/roblox/callback`
4. Copy the Client ID and Client Secret (the secret is shown once).

A new app is private and limited to 10 users until Roblox reviews it.

## 3. Add server settings (Vercel: Project → Settings → Environment Variables)

| Name | Value |
|---|---|
| `ROBLOX_CLIENT_ID` | Client ID |
| `ROBLOX_CLIENT_SECRET` | Client secret (server only; never put it in the code or chat) |
| `ROBLOX_REDIRECT_URI` | exactly the redirect URL from step 2 |
| `ROBLOX_SESSION_SECRET` | any random text, 32 characters or more |

Redeploy, open Forge, and tap the account icon at the top right.

## 4. On your phone
In Chrome, open Forge, then menu → **Add to Home screen → Install**. The installed app opens full screen in landscape.
In a normal browser tab, use **View → Full screen landscape**.

## Android APK (step 11, not built yet)
A native package locks rotation with `android:screenOrientation="sensorLandscape"` (both landscape directions).
Roblox sign-in must open in the system browser or a Custom Tab, not an embedded WebView.
