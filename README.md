# BetterTab Web

A customizable new-tab page with wallpapers, a clock, widgets, app shortcuts, and web search. This is a static web app based on [BetterTab](https://github.com/rahul-codes-insta/better-tab).

## Features

- Search the web with Google and other supported search providers.
- Add website shortcuts and choose whether they open in the current tab or a new tab.
- Customize wallpapers, widgets, clock, and appearance.
- Install the site as a standalone Progressive Web App (PWA) in Chrome.

Most settings and personal content are saved in the current browser profile.

## Run locally

Serve the project over HTTP; opening `index.html` directly as a `file://` URL may prevent JavaScript modules from loading.

In Visual Studio Code, open this folder and use the Live Server extension to open `index.html`. The local site is available only while the server is running.

## Install as a PWA

Open the site over HTTPS or on `localhost` in Chrome, then choose **Install BetterTab** from the browser menu. Launch the installed app from your system's app launcher to open it in a standalone window.

The PWA manifest does not provide offline support. A locally hosted app still needs its local server running; a hosted app needs an internet connection.

## Deploy with GitHub Pages

1. Push this project to a GitHub repository.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. Open the HTTPS URL provided by GitHub Pages and install the PWA from Chrome.

There is no build step. The manifest and asset paths are relative, so they also work when GitHub Pages hosts the project under a repository path.

## License

Licensed under the MIT License. See [LICENSE](LICENSE).
