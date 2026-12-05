# Publish this project on GitHub

## 1. Create the repository

1. Open <https://github.com/new>.
2. Repository name: `udemy-dark-mode`.
3. Choose **Public** if you want users and Chrome Web Store reviewers to be able to inspect the source. Choose **Private** if you only want private source control.
4. Do not initialize it with a README, `.gitignore`, or license; those files are already in this folder.
5. Create the repository and copy its HTTPS URL.

## 2. Push this source folder

Open a terminal in the extracted `udemy-dark-mode` folder (the folder containing `manifest.json`) and run:

```bash
git init -b main
git add .
git commit -m "Initial release: Udemy Dark Mode v0.3.34"
git remote add origin https://github.com/YOUR-USERNAME/udemy-dark-mode.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username, or use the repository URL GitHub gives you. Git may ask you to configure your commit name and email if this is your first commit.

## 3. Create the v0.3.34 GitHub release

```bash
git tag -a v0.3.34 -m "Udemy Dark Mode v0.3.34"
git push origin v0.3.34
```

Then open the repository on GitHub, choose **Releases** → **Draft a new release**, select tag `v0.3.34`, add the release title and notes from `CHANGELOG.md`, and attach `udemy-dark-mode-v0.3.34-store.zip` as a release asset.

## 4. Add the public privacy-policy link

Once the repository is public, the privacy policy can be linked at:

```text
https://github.com/YOUR-USERNAME/udemy-dark-mode/blob/main/PRIVACY_POLICY.md
```

Use the actual repository owner in place of `YOUR-USERNAME`.

## Licensing note

This package intentionally does not add an open-source license. A public GitHub repository is visible to others, but without a license the default copyright restrictions still apply. Add a license (for example, MIT or Apache-2.0) only if you intentionally want to grant those permissions.
