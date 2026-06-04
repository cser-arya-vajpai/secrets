# GitHub Secrets Demonstration Project

A bare minimum project designed to illustrate how **GitHub Secrets** work by injecting a secret token into a GitHub Actions workflow and reading it inside a Node.js script.

---

## How It Works

```mermaid
graph TD
    A[Add Secret in GitHub Repo Settings] -->|SUPER_SECRET_TOKEN| B(GitHub Secrets Vault)
    C[GitHub Actions Triggered] --> D[Workflow Environment Setup]
    B -->|Inject Secret| D
    D -->|env.SUPER_SECRET_TOKEN| E[node index.js runs]
    E -->|Validation & Length Check| F[Console Logs Result]
```

1. You save your sensitive token securely in your GitHub repository's settings under **Secrets**.
2. When the GitHub Action runs, it retrieves the secret from the vault and sets it as an environment variable (`SUPER_SECRET_TOKEN`) inside the running container.
3. The Node.js application ([index.js](file:///C:/Users/ARYA%20VAJPAI/OneDrive/Desktop/secrets/index.js)) reads the environment variable using `process.env.SUPER_SECRET_TOKEN` and validates it safely.

---

## Step-by-Step Guide to Run this Project

### 1. Initialize Git and Push to GitHub
If you haven't already initialized git and pushed this project to your GitHub repository:
```bash
git init
git add .
git commit -m "initial commit: add secrets demo code"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

### 2. Configure the GitHub Secret
To make your secret available to the GitHub Actions runner:
1. Go to your repository on **GitHub.com**.
2. Click on the **Settings** tab.
3. In the left sidebar, navigate to **Secrets and variables** > **Actions**.
4. Click the **New repository secret** button.
5. Set the **Name** to:
   ```text
   SUPER_SECRET_TOKEN
   ```
6. Set the **Value** to your secret token (e.g., `MySuperSecretTokenValue123!`).
7. Click **Add secret**.

> [!NOTE]
> Once saved, you cannot view the value of the secret on GitHub again; you can only update or delete it. This is a security feature to prevent accidental leaks.

### 3. Run and Verify the Action
1. Go to the **Actions** tab in your repository.
2. Select the **Verify GitHub Secret** workflow from the left sidebar.
3. Click the **Run workflow** dropdown on the right side and click the green **Run workflow** button.
4. Once the run finishes, click on the workflow run, open the **verify-secret-job**, and expand the **Run Secret Verification Script** step.
5. You will see:
   * A confirmation that the token was successfully loaded.
   * The length of the secret.
   * A partially masked preview (showing only the first/last characters) to prove it was successfully injected and processed.

> [!IMPORTANT]
> GitHub automatically detects and masks the full secret value (printing it as `***` in the logs) to protect it from being exposed, even if you try to log it directly!
