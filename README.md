# Ananya Singla: Portfolio

A personal portfolio built with plain HTML, CSS and JavaScript. No build step, dependencies or API keys.

## Files

```
index.html               All page content
style.css                Design (variables at the top)
script.js                Your links, mobile menu, animations
assets/images/           Favicon, photo and project screenshots
assets/resume.pdf        Placeholder: replace with your resume
README.md                This guide
```

## Run it in VS Code

1. Unzip the folder, then in VS Code choose **File > Open Folder** and select `portfolio`.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**.

Without the extension, you can double-click `index.html` to open it in a browser.

## Where to edit

| To change | Go to |
|---|---|
| Name | `index.html`: search for `Ananya Singla` (title, description, logo label, hero, photo alt, footer, resume download name). Initials `AS`: the logo, `favicon.svg`, `profile-placeholder.svg` |
| Introduction | `index.html`, HERO section, `hero-title` and `hero-intro` |
| About | `index.html`, ABOUT section |
| Skills | `index.html`, SKILLS section: add or remove `<li>` items |
| Projects | `index.html`, PROJECTS section |
| Experience | `index.html`, EXPERIENCE section |
| GitHub, LinkedIn, email | Top of `script.js` (`LINKS`) |
| Project links | The `href=""` on each project card |
| Resume | Replace `assets/resume.pdf`, keeping the same name |
| Colours, fonts, spacing | `:root` at the top of `style.css` |

### Add your photo
Put it in `assets/images/` (for example `profile.jpg`, portrait orientation, under 300 KB) and change the hero image to `src="assets/images/profile.jpg"`.

### Add, remove or edit a project
Each project sits between `PROJECT CARD ... copy from here` and `to here`. Copy that whole block to add one, or delete it to remove one. The grid rearranges itself. Put screenshots (16:10, such as 1280 x 800) in `assets/images/` and update the card's `src` and `alt`.

### Fill in placeholders
Yellow dashed text looks like `<span class="ph">[Add technologies]</span>`. Replace the **whole span** with your text. For technologies, use one `<li>` per item.

### Show certifications
In the CERTIFICATIONS section, delete the word `hidden`, then fill in the card. To add it to the menu, add `<li><a href="#certifications">Certifications</a></li>` to the navigation.

## Before you publish

- [ ] Replace `assets/resume.pdf`. A public site makes this file public, so consider leaving out your phone number and home address.
- [ ] Fill in the three links in `script.js`.
- [ ] Add project links, contributions and technologies.
- [ ] Confirm your TEN role, dates and responsibilities, or delete that section and its menu link.
- [ ] Add a photo and screenshots, or remove the placeholder images.
- [ ] Search `index.html` for `class="ph"`. Only the hidden certifications card should remain.
- [ ] Keep only the skills you could answer interview questions about.

## Deploy with GitHub Pages

1. Sign in to GitHub and create a **public** repository named `your-username.github.io` (use your real username).
2. Click **uploading an existing file** (or **Add file > Upload files**).
3. Drag in the **contents** of the `portfolio` folder, including `assets`. `index.html` must be at the top level of the repository.
4. Click **Commit changes**.
5. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
6. After a few minutes, visit `https://your-username.github.io`.

Any other repository name also works; the address is then `https://your-username.github.io/repository-name/`. All paths here are relative, so nothing needs changing.

To update the site, edit the files and upload or push them again. File names are case-sensitive on GitHub Pages: `Profile.JPG` and `profile.jpg` are different files.
